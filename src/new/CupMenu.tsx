import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { treats, worries } from '../data/site';
import { Mark, Mood } from './ui';

/** Which face the drop makes for each treatment, and the words people use for it. */
const feels: Record<string, string> = { stone: 'waves', bladder: 'leak', flow: 'weak', burn: 'burn', family: 'baby', look: 'blood' };
const said = (id: string) => worries.find((w) => w.id === feels[id])!.say;

/** The menu under "What she treats": a sample cup that fills to the problem you point at. */
export function CupMenu({ onPick }: { onPick: () => void }) {
  const [at, setAt] = useState<number | null>(null);
  const level = { '--at': at === null ? 0.62 : (at + 0.5) / treats.length } as CSSProperties;
  return (
    <>
      <div className="cup" style={level} aria-hidden="true">
        <div className="glass-in"><div className="water"><svg viewBox="0 0 400 24" preserveAspectRatio="none"><path d="M0 12Q25 0 50 12T100 12T150 12T200 12T250 12T300 12T350 12T400 12V24H0Z" /></svg></div></div>
        <div className="float"><Mood id={at === null ? 'baby' : feels[treats[at].id]} /></div>
        {treats.map((t, i) => <i key={t.id} className={i === at ? 'tick on' : 'tick'} style={{ top: `${((i + 0.5) / treats.length) * 100}%` }} />)}
      </div>
      <ul onPointerLeave={() => setAt(null)}>
        {treats.map((t, i) => (
          <li key={t.id}><Link to={`/expertise#${t.id}`} onClick={onPick} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}><Mark id={t.id} /><span><b>{t.name}</b><small>{said(t.id)}</small></span></Link></li>
        ))}
      </ul>
      <p className="cup-end"><span>None of these sounds like you?</span><Link to="/#quiet" onClick={onPick}>Pick it in your own words</Link></p>
    </>
  );
}

/** The same list inside the phone menu. */
export const TreatLinks = ({ onPick }: { onPick: () => void }) => (
  <ul className="sheet-sub">{treats.map((t) => <li key={t.id}><Link to={`/expertise#${t.id}`} onClick={onPick}><Mark id={t.id} />{t.name}</Link></li>)}</ul>
);
