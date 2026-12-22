import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { doctor, faqs, rules, stoneAdvice, stones, treats, urgent, visit, worries } from '../data/site';
import { Bob, Book, Drop, Edge, Fill, Mark, Mood, Wet, useSeen, still } from './ui';
import { Doctor } from './Doctor';

/** Private guide. The answer sits beside the choices, or opens right under the one you tapped on a phone. */
export function Quiet() {
  const [id, setId] = useState('night');
  const [hidden, setHidden] = useState(false);
  const [wide, setWide] = useState(true);
  const w = worries.find((x) => x.id === id)!;
  const back = useRef<HTMLButtonElement>(null), hide = useRef<HTMLButtonElement>(null), tapped = useRef<{ el: HTMLElement; top: number } | null>(null);
  useEffect(() => { const m = matchMedia('(min-width: 900px)'), f = () => setWide(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  useEffect(() => {
    if (!hidden) return;
    back.current?.focus();
    const from = hide.current;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setHidden(false); if (e.key === 'Tab') e.preventDefault(); };
    addEventListener('keydown', k); document.documentElement.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.documentElement.style.overflow = ''; from?.focus(); };
  }, [hidden]);
  // Keep the tapped choice under the finger when an answer above it closes.
  useLayoutEffect(() => { const t = tapped.current; if (t) { scrollBy({ top: t.el.getBoundingClientRect().top - t.top, behavior: 'instant' }); tapped.current = null; } }, [id]);
  const answer = (
    <div className="answer" aria-live="polite"><div key={id} className="in">
      <div className="say"><Mood id={w.id} /><p className="big">{w.answer}</p></div>
      <div><h3>Before you come</h3><p>{w.first}</p></div>
      <div className="now"><h3>Go to a hospital today if</h3><p>{w.today}</p></div>
    </div></div>
  );
  return (
    <section className="deep quiet-guide" id="quiet" aria-labelledby="quiet-h">
      <Edge />
      <div className="wrap">
        <div className="pick">
          <Bob id="quiet-h">What are the waterworks up to?</Bob>
          <p>Tap one. Nothing is saved or sent.</p>
          <div className="pebbles" role="group" aria-label="Pick what sounds like you">
            {worries.map((x) => <Fragment key={x.id}>
              <button type="button" aria-pressed={x.id === id} onClick={(e) => { if (!wide && x.id !== id) tapped.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; setId(x.id); }}>{x.say}</button>
              {!wide && x.id === id && answer}
            </Fragment>)}
          </div>
          <button ref={hide} type="button" className="btn hide" onClick={() => setHidden(true)}><span>Someone’s coming, hide this</span></button>
        </div>
        <div className="side">{wide && answer}<p className="small">General information, not a diagnosis. Only an examination can tell you what it is.</p></div>
      </div>
      {hidden && <div className="cover" role="dialog" aria-modal="true" aria-label="Screen hidden"><p>Drink a glass of water.</p><button ref={back} type="button" className="btn" onClick={() => setHidden(false)}><span>They’ve gone, go back</span></button></div>}
    </section>
  );
}

/** Drag to the size on your scan report and see what usually happens. */
export function StoneScale() {
  const [mm, setMm] = useState(5);
  const like = stones.find((s) => mm <= s.max)!.like, adv = stoneAdvice.find((s) => mm <= s.max)!;
  const k = 11, r = (mm / 2) * k, tube = 22, b = Math.max(tube, r + 7), W = Math.max(70, r * 2.1);
  const side = (s: number) => `M-10 ${160 + s * tube}H${360 - W}C${360 - W * 0.5} ${160 + s * tube} ${360 - W * 0.55} ${160 + s * b} 360 ${160 + s * b}S${360 + W * 0.5} ${160 + s * tube} ${360 + W} ${160 + s * tube}H730`;
  const pass = mm <= 4;
  return (
    <section className="scale" aria-labelledby="scale-h">
      <Edge />
      <div className="wrap">
        <div className="words">
          <Bob id="scale-h">Meet your stone</Bob>
          <p>Find the number in millimetres on your scan. Slide to it.</p>
          <label htmlFor="mm">Stone size</label>
          <div className="slide"><input id="mm" type="range" min={2} max={25} value={mm} style={{ '--at': `${((mm - 2) / 23) * 100}%` } as CSSProperties} aria-valuetext={`${mm} millimetres, about the size of ${like}`} onChange={(e) => setMm(+e.target.value)} /></div>
          <p className="ends" aria-hidden="true"><span>2 mm</span><span>25 mm</span></p>
          <div className="advice" aria-live="polite"><h3>{adv.head}</h3><p>{adv.body}</p></div>
        </div>
        <figure>
          <p className="mm"><b>{mm}</b> mm<span>about {like}</span></p>
          <svg viewBox="0 0 720 320" aria-hidden="true">
            <path className="wet-l" d={`M-10 160H${pass ? 730 : 360}`} strokeWidth={tube * 2 - 6} />
            <path className="wall" d={side(-1)} /><path className="wall" d={side(1)} />
            <path className="rock" transform={`translate(360 160) scale(${r / 50})`} d="M-50 4C-56 -26 -30 -50 2 -48S54 -28 52 4S28 50 -4 48S-45 34 -50 4Z" />
            <path className="shine" transform={`translate(360 160) scale(${r / 50})`} d="M-28 -12C-22 -26 -12 -32 2 -32" />
          </svg>
          <figcaption>The tube from kidney to bladder is only about 3 to 4 mm wide. Drawn to scale.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Treats({ full = false }: { full?: boolean }) {
  return (
    <section className="treats" id="treats" aria-labelledby="treats-h">
      <Edge />
      <div className="wrap">
        {full ? <h2 id="treats-h" className="sr-only">Conditions and treatments</h2> : <Bob id="treats-h">Kidneys, bladder and the pipes between</Bob>}
        <ul>{treats.map((t) => <li key={t.id} id={t.id}><Mark id={t.id} /><h3>{t.name}</h3><p>{t.plain}</p><p className="terms">On your report it may say: {t.terms}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function Meet() {
  return (
    <section className="meet" aria-labelledby="meet-h">
      <Edge />
      <div className="wrap">
        <div className="frame"><Doctor crop /></div>
        <div>
          <Bob id="meet-h">Every family has a urology story. Nobody tells it.</Bob>
          <p className="big">{doctor.name} is a urologist, so she gets the untold version. Kidneys, bladder, prostate and the pipes in between, for women, men and children.</p>
          <p className="creds">{doctor.degrees} · {doctor.years}+ years in urology</p>
          <p>Most of those stories open with “this is probably silly”.</p>
          <Link className="btn quiet" to="/about"><span>Her side of the desk</span></Link>
        </div>
      </div>
    </section>
  );
}

export function Rules() {
  return (
    <section className="rules deep" aria-labelledby="rules-h">
      <div className="wrap"><h2 id="rules-h">House rules</h2><ol>{rules.map((x) => <li key={x.rule}><h3><Fill>{x.rule}</Fill></h3><p>{x.why}</p></li>)}</ol></div>
    </section>
  );
}

/** The first visit as a stream that fills as you scroll. */
export function River() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; if (still()) { el.style.setProperty('--run', '1'); return; }
    let raf = 0;
    const f = () => { raf = 0; const r = el.getBoundingClientRect(); el.style.setProperty('--run', String(Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.12))))); };
    const s = () => { raf ||= requestAnimationFrame(f); };
    f(); addEventListener('scroll', s, { passive: true }); addEventListener('resize', s);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', s); removeEventListener('resize', s); };
  }, []);
  const wide = 'M0 210C90 90 200 90 300 200S520 330 640 210S860 80 980 200S1160 320 1300 190', tall = 'M40 0C100 90 -20 180 40 270S100 450 40 540S-20 720 40 810S80 940 40 1000';
  return (
    <section className="river" aria-labelledby="river-h">
      <Edge />
      <div className="wrap">
        <div className="top"><h2 id="river-h">Your first visit, <Wet>in four sips</Wet></h2></div>
        <div className="stream" ref={ref}>
          <svg className="w" viewBox="0 0 1300 420" preserveAspectRatio="none" aria-hidden="true"><path className="bed" d={wide} /><path className="run" pathLength={1} d={wide} /></svg>
          <svg className="t" viewBox="0 0 80 1000" preserveAspectRatio="none" aria-hidden="true"><path className="bed" d={tall} /><path className="run" pathLength={1} d={tall} /></svg>
          <ol>{visit.map((v) => <li key={v.head}><svg className="step" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C15.5 7 20 10.5 20 15.500a8 8 0 0 1-16 0C4 10.500 8.500 7 12 1.500Z" /></svg><h3>{v.head}</h3><p>{v.body}</p></li>)}</ol>
        </div>
      </div>
    </section>
  );
}

export function Urgent() {
  return (
    <section className="urgent" aria-labelledby="urgent-h">
      <Edge />
      <div className="wrap"><div><h2 id="urgent-h">Close this website and go now if</h2><a className="btn" href="tel:108"><span>Call 108 for an ambulance</span></a></div>
        <ul>{urgent.map((u) => <li key={u}><Drop />{u}</li>)}</ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-h">
      <Edge />
      <div className="wrap"><Bob id="faq-h">Asked in a very low voice</Bob>
        <div>{faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  );
}

export function BookForm() {
  const [err, setErr] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const [ref, seen] = useSeen<HTMLElement>();
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget, d = new FormData(form), g = (k: string) => String(d.get(k) ?? '').trim();
    const x: Record<string, string> = {};
    if (g('name').length < 2) x.name = 'Please add your name.';
    if (!/^(\+?91)?[6-9]\d{9}$/.test(g('phone').replace(/[\s-]/g, ''))) x.phone = 'Please add a 10-digit mobile number.';
    setErr(x); setNote('');
    const bad = Object.keys(x)[0]; if (bad) { form.querySelector<HTMLInputElement>(`[name=${bad}]`)?.focus(); return; }
    if (!doctor.whatsapp) { setNote('This is a preview. Nothing was sent, because the clinic’s WhatsApp number hasn’t been added yet.'); return; }
    const text = `Hello, I'd like a visit with ${doctor.name}.\nName: ${g('name')}\nPhone: ${g('phone')}\nBest time: ${g('time')}`;
    open(`https://wa.me/${doctor.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setNote('WhatsApp has opened with your message. Press send there to finish.');
  };
  return (
    <section className={`book deep ${seen ? 'seen' : ''}`} id="book" ref={ref} aria-labelledby="book-h">
      <Edge />
      <div className="wrap">
        <div><Bob id="book-h">Leave a name. Keep the story.</Bob><p className="big">The clinic only needs to know who to call. The rest can wait for the room.</p>
          <dl>{doctor.phone && <div><dt>Call</dt><dd><a href={`tel:+91${doctor.phone.slice(1)}`}>{doctor.phoneShown}</a></dd></div>}<div><dt>Where</dt><dd>Susheela Hospital<br />{doctor.street}<br />{doctor.city} {doctor.postcode}<br /><a href={doctor.map} target="_blank" rel="noopener">Get directions<span className="sr-only"> (opens Google Maps)</span></a></dd></div>{doctor.hours && <div><dt>When</dt><dd>{doctor.hours}</dd></div>}</dl></div>
        {/* POST, so a name and number never land in the address bar if scripts fail. */}
        <form method="post" onSubmit={send} noValidate>
          <label>Your name<input name="name" autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? 'e-n' : undefined} />{err.name && <em id="e-n">{err.name}</em>}</label>
          <label>Mobile number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby={err.phone ? 'e-p' : undefined} />{err.phone && <em id="e-p">{err.phone}</em>}</label>
          <fieldset><legend>Best time</legend>{['Morning', 'Afternoon', 'Any time'].map((t, i) => <label key={t}><input type="radio" name="time" value={t} defaultChecked={i === 2} /><span>{t}</span></label>)}</fieldset>
          <button className="btn sun" type="submit"><span>Ask for a visit on WhatsApp</span></button>
          <p className="fine">This website doesn’t save what you type. Your details go out only when you press send in WhatsApp. <Link to="/privacy">Privacy</Link></p>
          <p role="status" className="note">{note}</p>
        </form>
      </div>
    </section>
  );
}

export { Book };
