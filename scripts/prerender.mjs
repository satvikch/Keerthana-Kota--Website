// Writes every page as real HTML, so it can be read by Google and without scripts.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { render, pages, doctor, faqs, legal } = await import(pathToFileURL(path.resolve('dist-server/server.js')).href);
const shell = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// The public address, e.g. https://example.com or https://user.github.io/repo. Set by the deploy;
// without it, pages are written without the tags that need a full address.
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
const abs = (p) => site + (p === '/' ? '/' : p);
const put = (url, title, description, file, extra = '', canonical = true) => {
  const share = site ? `${canonical ? `<link rel="canonical" href="${abs(url)}"><meta property="og:url" content="${abs(url)}">` : ''}<meta property="og:image" content="${site}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(doctor.name)}, consultant urologist, Susheela Hospital, Kothapet">` : '';
  const head = `<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(doctor.name)}"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">${share}<meta name="twitter:card" content="summary_large_image">${extra}`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, shell.replace('<!--head-->', () => head).replace('<!--app-->', () => render(url)));
};
const tag = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const physician = tag({ '@context': 'https://schema.org', '@type': 'Physician', name: doctor.name, ...(site && { url: abs('/about'), image: `${site}/og.png` }), medicalSpecialty: 'Urologic', telephone: '+91' + doctor.phone.slice(1), workLocation: { '@type': 'Hospital', name: 'Susheela Hospital' }, address: { '@type': 'PostalAddress', streetAddress: doctor.street, postalCode: doctor.postcode, addressLocality: doctor.city, addressRegion: 'Telangana', addressCountry: 'IN' } });
const faq = tag({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
const website = site ? tag({ '@context': 'https://schema.org', '@type': 'WebSite', name: doctor.name, url: abs('/'), inLanguage: 'en-IN' }) : '';
// Home > page, for every page but the home page.
const crumbs = (p) => site ? tag({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') }, { '@type': 'ListItem', position: 2, name: p.label, item: abs(p.path) }] }) : '';
const data = { '/': physician + website, '/about': physician, '/contact': physician, '/patient-info': faq };
const all = [...pages, ...legal];
for (const p of all) put(p.path, p.title, p.description, p.path === '/' ? 'dist/index.html' : `dist${p.path}.html`, (data[p.path] ?? '') + (p.path === '/' ? '' : crumbs(p)));
put('/404', `Page not found | ${doctor.name}`, 'This page could not be found. Try the home page or call the clinic.', 'dist/404.html', '', false);
// robots.txt always; the sitemap only when the public address is known.
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((p) => `  <url><loc>${abs(p.path)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Wrote ${pages.length + legal.length + 1} pages`);
