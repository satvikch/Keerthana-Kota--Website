import { Link } from 'react-router-dom';
import { approved, legal } from '../data/site';
import { Bob } from '../new/ui';

/** Privacy and disclaimer: the short answer first, then the detail. */
export function LegalPage({ path }: { path: string }) {
  const p = legal.find((x) => x.path === path)!, other = legal.find((x) => x.path !== path)!;
  return (
    <article className="legal">
      <div className="wrap">
        <header>
          <Bob as="h1">{p.head}</Bob>
          <p className="when">{approved ? `Last updated ${approved}` : 'Draft, waiting for the doctor’s approval'}</p>
        </header>
        <p className="short">{p.short}</p>
        <div className="parts">{p.parts.map((x) => <section key={x.head}><h2>{x.head}</h2><div>{x.body.map((b) => <p key={b}>{b}</p>)}</div></section>)}</div>
        <p className="next">Also worth a minute: <Link to={other.path}>{other.label}</Link></p>
      </div>
    </article>
  );
}
