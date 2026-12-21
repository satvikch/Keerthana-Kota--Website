import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { doctor } from '../data/site';
import { icons, moods } from './art';

export const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useSeen<T extends Element>(margin = '-15% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** Headline whose letters ride one passing wave. The words are visible from the start. */
export function Bob({ children, as: Tag = 'h2', className = '', id }: { children: string; as?: 'h1' | 'h2' | 'span'; className?: string; id?: string }) {
  const [ref, seen] = useSeen<HTMLElement>();
  let n = 0;
  return (
    <Tag ref={ref as never} id={id} className={`bob ${seen ? 'go' : ''} ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((w, i) => (
          <span key={i}>{i > 0 && ' '}<span className="word">{[...w].map((c, j) => <i key={j} style={{ animationDelay: `${n++ * 22}ms` }}>{c}</i>)}</span></span>
        ))}
      </span>
    </Tag>
  );
}

/** The smiling drop from the opening screen. */
export const Drip = () => <svg className="drip" viewBox="50 30 140 200" aria-hidden="true"><ellipse cx="120" cy="206" rx="58" ry="9" fill="var(--m)" /><path fill="var(--d)" d="M120 40C146 82 172 108 172 142A52 52 0 0 1 68 142C68 108 94 82 120 40Z" /><g className="eyes" fill="var(--l)"><circle cx="102" cy="138" r="7" /><circle cx="138" cy="138" r="7" /></g><path d="M106 158q14 13 28 0" fill="none" stroke="var(--l)" strokeWidth="5" strokeLinecap="round" /><circle cx="87" cy="155" r="7" fill="var(--s)" /><circle cx="153" cy="155" r="7" fill="var(--s)" /></svg>;

/** A small wave drawn under the words that matter. */
export function Wet({ children }: { children: ReactNode }) {
  return <span className="wet">{children}<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M2 8C18 1 32 1 50 7S84 13 100 7S134 1 150 7S184 13 198 6" /></svg></span>;
}

export const Drop = () => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500C15.500 7.500 19 11 19 15a7 7 0 0 1-14 0C5 11 8.500 7.500 12 2.500Z" fill="currentColor" /></svg>;

export function Book({ children = 'Ask for a visit', quiet = false }: { children?: ReactNode; quiet?: boolean }) {
  return <Link to="/contact#book" className={`btn ${quiet ? 'quiet' : ''}`}><span>{children}</span></Link>;
}

export function NameBlock() {
  return (
    <div className="name">
      <strong>{doctor.name}</strong>
      {doctor.degrees && <span>{doctor.degrees}</span>}
      <span>{doctor.role}, {doctor.city}</span>
      <span>{doctor.hospital}</span>
    </div>
  );
}

/** The one wave between two sections. Each section draws only its own top edge, so a join never gets two. */
export const Edge = () => (
  <svg className="edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 35Q180 -27 360 35T720 35T1080 35T1440 35V71H0Z" />
  </svg>
);

export const Mark = ({ id }: { id: string }) => <svg className="mark" viewBox="0 0 96 96" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[id] }} />;

/** The drop, feeling what you feel. */
export const Mood = ({ id }: { id: string }) => <svg className="mood" viewBox="44 24 164 196" aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<path fill="var(--d)" d="M120 40C146 82 172 108 172 142A52 52 0 0 1 68 142C68 108 94 82 120 40Z"/>${moods[id]}` }} />;

/** Large words that stand as an outline and fill with water when you reach them. Solid without scripts or motion. */
export function Fill({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [full, setFull] = useState(true);
  useEffect(() => {
    const el = ref.current!;
    if (still() || el.getBoundingClientRect().top < innerHeight) return;
    setFull(false);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setFull(true); io.disconnect(); } }, { rootMargin: '0px 0px -18% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} className={`drain ${full ? 'full' : ''}`}><span className="glass" aria-hidden="true">{children}</span><span className="fill">{children}</span></span>;
}
