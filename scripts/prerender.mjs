// Writes every page as real HTML, so it can be read by Google and without scripts.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { render, pages, doctor, faqs, legal } = await import(pathToFileURL(path.resolve('dist-server/server.js')).href);
const shell = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const put = (url, title, description, file, extra = '') => {
  const head = `<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">${extra}`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, shell.replace('<!--head-->', () => head).replace('<!--app-->', () => render(url)));
};
const tag = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const physician = tag({ '@context': 'https://schema.org', '@type': 'Physician', name: doctor.name, medicalSpecialty: 'Urologic', telephone: '+91' + doctor.phone.slice(1), workLocation: { '@type': 'Hospital', name: 'Susheela Hospital' }, address: { '@type': 'PostalAddress', streetAddress: doctor.street, postalCode: doctor.postcode, addressLocality: doctor.city, addressRegion: 'Telangana', addressCountry: 'IN' } });
const faq = tag({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
const data = { '/': physician, '/about': physician, '/contact': physician, '/patient-info': faq };
for (const p of [...pages, ...legal]) put(p.path, p.title, p.description, p.path === '/' ? 'dist/index.html' : `dist${p.path}.html`, data[p.path] ?? '');
put('/404', `Page not found | ${doctor.name}`, 'This page could not be found.', 'dist/404.html');
console.log(`Wrote ${pages.length + legal.length + 1} pages`);
