import { useState } from 'react';
import { Bob, Book, NameBlock } from '../ui';
import { Doctor } from '../Doctor';

const grains = [[-64, -26, 9], [-38, 16, 13], [-12, -18, 11], [14, 14, 9], [38, -14, 12], [62, 12, 8], [-52, 34, 6], [30, 34, 7], [4, 38, 5], [80, -20, 6]];
const pipe = 'M-40 150C120 40 250 40 400 130S640 250 800 160S1080 30 1220 110S1400 200 1500 130';

/** Hero 2: one line of water, one stone in the way. The visitor breaks it. */
export function Stone() {
  const [broken, setBroken] = useState(false);
  return (
    <section className={`hero stone ${broken ? 'broken' : ''}`} aria-label="Introduction">
      <h1><Bob as="span">Small stone.</Bob> <Bob as="span" className="r">Whole day gone.</Bob></h1>
      <div className="pipe">
        <svg viewBox="0 0 1440 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path className="wall" d={pipe} /><path className="dry" d={pipe} /><path className="water" pathLength={1} d={pipe} />
          <g transform="translate(720 200)">
            <path className="rock" d="M-52 6C-58 -28 -30 -52 2 -48S56 -26 54 6S26 50 -6 48S-48 36 -52 6Z" />
            <g className="grains">{grains.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} style={{ transitionDelay: `${i * 18}ms` }} />)}</g>
          </g>
        </svg>
        <button type="button" className="btn breaker" onClick={() => setBroken(!broken)}><span>{broken ? 'Put it back' : 'Break the stone'}</span></button>
      </div>
      <div className="foot">
        <div className="who"><span className="face"><Doctor crop /></span><NameBlock /></div>
        <p aria-live="polite">{broken ? 'That’s roughly the job. A laser can often do it through a thin camera, with no cuts.' : 'Kidney stones are her department. So are prostate trouble, leaks and the loo at 3 am.'}</p>
        <Book />
      </div>
    </section>
  );
}
