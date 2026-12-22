import { useEffect, useRef, useState } from 'react';
import { Bob, Book, NameBlock, still } from '../ui';
import { Doctor } from '../Doctor';
import { Drain } from '../Drain';
import { Tide } from '../Tide';

const pairs = [['awkward.', 'Tuesday.'], ['TMI.', 'useful.'], ['3 am.', 'a clue.'], ['silly.', 'a sign.']];

/** Hero 1: how it feels to you on one side, how it looks to her on the other, and the doctor where they meet. */
export function Between() {
  const ref = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [n, setN] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [near, setNear] = useState(true);
  useEffect(() => {
    if (still()) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.25 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  // Loops through the pairs until paused, and rests while the hero is off screen.
  useEffect(() => {
    if (!playing || !near) return;
    const t = setTimeout(() => setN((n + 1) % pairs.length), first.current ? 7000 : 6800);
    first.current = false;
    return () => clearTimeout(t);
  }, [n, playing, near]);
  useEffect(() => {
    if (still() || !matchMedia('(hover: hover)').matches) return;
    const el = ref.current!, eyes = el.querySelector<SVGGElement>('.pupils')!;
    const f = (e: PointerEvent) => { const r = eyes.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top; const d = Math.hypot(x, y) || 1, k = Math.min(1, d / 260); eyes.style.transform = `translate(${(x / d) * 5 * k}px,${(y / d) * 3.5 * k}px)`; };
    el.addEventListener('pointermove', f, { passive: true });
    return () => el.removeEventListener('pointermove', f);
  }, []);
  const [you, her] = pairs[n];
  return (
    <section ref={ref} className="hero between" aria-label="Introduction">
      <Tide phoneRest={0.52} />
      <svg className="rings" viewBox="-800 -800 1600 1600" aria-hidden="true">{[250, 370, 500, 640, 790].map((r, i) => <path key={r} style={{ animationDelay: `${i * -1.4}s` }} d={`M${r} 0C${r} ${r * .6} ${r * .5} ${r * .97} 0 ${r * .95}S${-r} ${r * .5} ${-r * .98} 0S${-r * .55} ${-r} 0 ${-r * .97}S${r} ${-r * .56} ${r} 0Z`} />)}</svg>
      <h1 className="split">
        <span className="sr-only">You call it awkward. She calls it Tuesday.</span>
        <span className="quietly" aria-hidden="true"><Bob as="span">You</Bob> <Bob as="span">call it</Bob> <Drain word={you} /></span>
        <span className="heard" aria-hidden="true"><Bob as="span">She</Bob> <Bob as="span">calls it</Bob> <Drain word={her} wait={420} /></span>
      </h1>
      <Doctor />
      <div className="lead">
        <p>Stones, leaks, prostate trouble, the bedroom. All of it is her day job.</p>
        <div className="acts"><Book /><a className="btn quiet" href="#quiet"><span>Check it privately</span></a></div>
      </div>
      <div className="right"><button type="button" className="more" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}<span className="sr-only"> the changing headline</span></button><NameBlock /></div>
    </section>
  );
}
