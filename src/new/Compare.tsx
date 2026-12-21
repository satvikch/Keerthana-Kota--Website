import { useEffect, useState } from 'react';

export const palettes = [['lilac', 'Soft lilac and peach'], ['sage', 'Soft sage and blush'], ['plum', 'Plum and lilac'], ['mulberry', 'Mulberry and rose'], ['violet', 'Violet and butter'], ['fig', 'Fig and pistachio']] as const;

/** Review bar: compare heroes and colours on the live page. Remove once both are chosen. */
export function Compare({ hero, setHero }: { hero: number; setHero: (n: number) => void }) {
  const [tone, setTone] = useState('plum');
  useEffect(() => { setTone(document.documentElement.dataset.tone ?? 'plum'); }, []);
  const paint = (t: string) => { document.documentElement.dataset.tone = t; localStorage.setItem('kk-tone', t); setTone(t); };
  return (
    <div className="compare" role="group" aria-label="Compare designs">
      <span>Hero</span>{[1, 2].map((n) => <button key={n} type="button" aria-pressed={hero === n} aria-label={`Hero ${n}`} onClick={() => { setHero(n); scrollTo({ top: 0 }); }}>{n}</button>)}
      <span className="c">Colour</span>{palettes.map(([t, name]) => <button key={t} type="button" className={`sw ${t}`} aria-pressed={tone === t} aria-label={name} title={name} onClick={() => paint(t)} />)}
    </div>
  );
}
