import { useEffect, useState } from 'react';
import { Between } from '../new/heroes/Between';
import { Stone } from '../new/heroes/Stone';
import { Compare } from '../new/Compare';
import { BookForm, Faq, Meet, Quiet, River, StoneScale, Treats, Urgent } from '../new/Sections';

export function Home() {
  const [hero, setHero] = useState(1);
  useEffect(() => { const n = +(new URLSearchParams(location.search).get('hero') ?? localStorage.getItem('kk-hero') ?? 1); if (n === 2) setHero(2); }, []);
  const choose = (n: number) => { setHero(n); localStorage.setItem('kk-hero', String(n)); };
  return (
    <>
      {hero === 1 ? <Between /> : <Stone />}
      <Quiet /><StoneScale /><Treats /><Meet /><River /><Urgent /><Faq /><BookForm />
      <Compare hero={hero} setHero={choose} />
    </>
  );
}
