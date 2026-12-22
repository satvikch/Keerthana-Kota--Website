import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { doctor, treats } from '../data/site';
import { Bob, Drip, Mark, still } from './ui';


/** About: her facts as a lab report, the one document every urology patient knows. */
export const AboutTop = () => {
  const rows: [string, string][] = [
    ['Qualifications', doctor.degrees ?? ''],
    ['Works as', `${doctor.role}`],
    ['In urology', `${doctor.years}+ years`],
    ['Sees', 'Women, men and children'],
    ['Mostly', 'Kidney stones, prostate, female urology, keyhole and laser surgery'],
    ['Where', `${doctor.hospital}, ${doctor.city}`],
  ];
  return (
    <section className="top-about">
      <div className="wrap">
        <div className="intro"><Bob as="h1">Yes, she chose urology.</Bob><p className="big">On purpose. Someone has to know how the pipes work, and it can’t be left to uncles on WhatsApp.</p></div>
        <figure className="report">
          <figcaption><span>Report</span><span>Urology · {doctor.city}</span></figcaption>
          <div className="who"><span className="lab">Name</span><p>{doctor.name}</p></div>
          <dl>{rows.filter(([, v]) => v).map(([k, v], i) => <div key={k} style={{ '--i': i } as CSSProperties}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="remark"><span className="lab">Remarks</span><p>No question too small, too late or too awkward.</p><span className="stamp" aria-hidden="true">On purpose</span></div>
        </figure>
      </div>
    </section>
  );
};

const stops = [['stone', 'Kidneys'], ['look', 'Checks'], ['bladder', 'Bladder'], ['flow', 'Prostate'], ['burn', 'Infections'], ['family', 'Fertility']];

/** What she treats: follow the water, tap a stop. */
export const TreatsTop = () => (
  <section className="top-treats">
    <div className="wrap"><Bob as="h1">From the first sip to the last drop</Bob><p className="big">Kidneys, bladder and the pipes between them, in women, men and children. Tap a stop to read about it.</p></div>
    <nav className="route" aria-label="Jump to a problem">
      <svg className="w" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 150Q110 -10 240 150T480 150T720 150T960 150T1200 150T1460 150" /><path className="run" pathLength={1} d="M-20 150Q110 -10 240 150T480 150T720 150T960 150T1200 150T1460 150" /></svg>
      <ul>{stops.map(([id, label]) => <li key={id}><a href={`#${id}`}><Mark id={id} /><span>{label}</span><span className="sr-only">: {treats.find((t) => t.id === id)!.name}</span></a></li>)}</ul>
    </nav>
  </section>
);

const eyes = [[8, 20, 1.1], [24, 58, .8], [41, 14, .9], [57, 50, 1.25], [74, 18, .85], [88, 56, 1], [15, 86, .75], [70, 88, .8]];

/** Your questions: a dark room full of eyes that politely look away. */
export function QuestionsTop() {
  const ref = useRef<HTMLDivElement>(null);
  const [shut, setShut] = useState(false);
  useEffect(() => {
    if (still() || !matchMedia('(hover: hover)').matches) return;
    const f = (e: PointerEvent) => ref.current?.querySelectorAll<SVGElement>('svg').forEach((s) => { const r = s.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1; s.style.setProperty('--x', `${(x / d) * 9}px`); s.style.setProperty('--y', `${(y / d) * 7}px`); });
    addEventListener('pointermove', f, { passive: true });
    return () => removeEventListener('pointermove', f);
  }, []);
  return (
    <section className="top-questions deep">
      <div className="wrap">
        <div><Bob as="h1">Nobody’s reading over your shoulder.</Bob>
          <button type="button" className="btn sun" aria-pressed={shut} onClick={() => setShut(!shut)}><span>{shut ? 'Fine, you can look' : 'Look away, everyone'}</span></button></div>
        <div ref={ref} className={`room ${shut ? 'shut' : ''}`} aria-hidden="true">
          {eyes.map(([x, y, k], i) => <svg key={i} viewBox="0 0 130 60" style={{ left: `${x}%`, top: `${y}%`, width: `${k * 17}%`, transitionDelay: `${i * 60}ms` }}>
            {[32, 98].map((c) => <g key={c}><g className="open"><ellipse cx={c} cy="30" rx="27" ry="25" /><circle className="pupil" cx={c} cy="30" r="12" /></g><path className="lid" d={`M${c - 24} 30q24 17 48 0`} /></g>)}
          </svg>)}
        </div>
      </div>
    </section>
  );
}

/** Contact: the drop asks, and takes no for an answer. */
export const ContactTop = () => (
  <section className="top-contact">
    <div className="wrap">
      <div><Bob as="h1">“It’s personal” is reason enough.</Bob><p className="big">The form below has two boxes. Neither of them says “why”.</p></div>
      <div className="chat" aria-hidden="true"><p className="a">So, what’s it about?</p><p className="b">I’ll tell the doctor.</p><Drip /></div>
    </div>
  </section>
);
