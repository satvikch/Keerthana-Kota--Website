import { useEffect, useState } from 'react';

/**
 * A word that drains to its outline and fills again with the next one, like a glass.
 * The outline is always there and the fill has the same edge, so nothing pops; outlines cross-fade while empty.
 */
export function Drain({ word, wait = 0 }: { word: string; wait?: number }) {
  const [shown, setShown] = useState(word);
  const [old, setOld] = useState('');
  const [full, setFull] = useState(true);
  useEffect(() => {
    if (word === shown) return;
    const a = setTimeout(() => setFull(false), wait);
    const b = setTimeout(() => { setOld(shown); setShown(word); }, wait + 900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [word, shown, wait]);
  useEffect(() => {
    if (!old) return;
    const a = setTimeout(() => setFull(true), 320), b = setTimeout(() => setOld(''), 520);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [old, shown]);
  return (
    <span className={`drain ${full ? 'full' : ''}`}>
      <span key={shown} className={`glass ${old ? 'in' : ''}`}>{shown}</span>
      {old && <span className="glass out">{old}</span>}
      <span className="fill">{shown}</span>
    </span>
  );
}
