import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { doctor, legal, pages } from '../data/site';
import { Book, Edge, Fill, still } from './ui';

let lenis: Lenis | null = null;

/** A K whose right side is a kidney, with the stone where stones get stuck. */
export const Logo = () => (
  <svg className="logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="var(--d)" d="M9 3C12 3 13.5 5 13.5 8V17C17 9 25 2.5 34 2.5C41 2.5 43 9 39 12.5C34 16.5 27.5 18 27.5 24S34 31.5 39 35.5C43 39 41 45.5 34 45.5C25 45.5 17 39 13.5 31V40C13.5 43 12 45 9 45S4.5 43 4.5 40V8C4.5 5 6 3 9 3Z" /><circle className="gem" cx="38.5" cy="24" r="5.500" fill="var(--s)" /></svg>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  useEffect(() => { const f = () => setAway(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); document.querySelector<HTMLElement>('.menu-btn')?.focus(); } };
    addEventListener('keydown', k); document.documentElement.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.documentElement.style.overflow = ''; };
  }, [open]);
  const links = pages.map((p) => <NavLink key={p.path} to={p.path} end>{p.label}</NavLink>);
  return (
    <header className={`head ${open ? 'open' : ''} ${away ? 'away' : ''} ${pathname === '/patient-info' ? 'on-deep' : pathname === '/contact' ? 'on-sun' : ''}`}>
      <div className="wrap">
        <Link to="/" className="brand"><Logo /><span>{doctor.name}</span></Link>
        <nav className="links" aria-label="Main">{links}</nav>
        <Book>Book a visit</Book>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="sheet" className="sheet" aria-label="Main, phone" hidden={!open}>{links}<Book /></nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="deep foot-end"><Edge /><div className="wrap">
      <p className="sign"><Fill>{doctor.name}</Fill></p>
      <nav aria-label="Footer">{[...pages, ...legal].map((p) => <Link key={p.path} to={p.path}>{p.label}</Link>)}</nav>
      <p>{doctor.role}, Susheela Hospital, {doctor.street}, {doctor.city} {doctor.postcode}.{doctor.hours && ` ${doctor.hours}.`}{doctor.phone && <> Appointments: <a href={`tel:+91${doctor.phone.slice(1)}`}>{doctor.phoneShown}</a>.</>}</p>
      <p>This site gives general information and doesn’t replace an examination. In an emergency, call <a href="tel:108">108</a>.</p>
    </div></footer>
  );
}

export function Shell() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (still() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
    return () => { lenis?.destroy(); lenis = null; };
  }, []);
  useEffect(() => {
    document.title = [...pages, ...legal].find((p) => p.path === pathname)?.title ?? `Page not found | ${doctor.name}`;
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) requestAnimationFrame(() => (lenis ? lenis.scrollTo(el, { immediate: true }) : el.scrollIntoView()));
    else if (!hash) { lenis?.scrollTo(0, { immediate: true }); scrollTo(0, 0); }
  }, [pathname, hash]);
  return <><a className="skip" href="#main">Skip to content</a><Header /><main id="main" key={pathname}><Outlet /></main><Footer /></>;
}
