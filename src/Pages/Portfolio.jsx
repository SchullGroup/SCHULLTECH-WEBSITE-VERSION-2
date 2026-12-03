import { useEffect, useRef, useState } from 'react';
import * as d from '../data/site';
import { useMeta } from '../hooks';
import Cta from '../components/Cta';
import {
  Btn, CaseCard, Head, LogoSection, Metrics, PageHead,
} from '../components/ui';

const FILTERS = [
  ['all', 'All work'],
  ['web apps', 'Web Apps'],
  ['mobile apps', 'Mobile Apps'],
  ['websites', 'Websites'],
];

const matches = (p, f) => f === 'all' || p.cat.includes(f);

export default function Portfolio() {
  useMeta(
    'Portfolio',
    'Platforms SchullTech designed, built and shipped — learning systems, marketplaces, booking platforms and talent networks across Africa.',
  );

  const [filter, setFilter] = useState('all');
  const grid = useRef(null);
  const first = useRef(true);

  // Replay the entrance on every card left visible after a filter change.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    grid.current.querySelectorAll('.case').forEach((el, i) => {
      if (el.classList.contains('is-hidden')) return;
      el.classList.remove('in');
      el.style.setProperty('--d', `${i * 45}ms`);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    });
  }, [filter]);

  return (
    <>
      <main>
        <PageHead
          crumbs={[{ label: 'Portfolio' }]}
          lines={['Platforms we', <>designed and <span className="mark">shipped</span></>]}
          lead="Our team finds operational holes in businesses and provides highly regarded digital solutions. Our approach involves evaluating every business and offering customised solutions that address their requirements while maximising care quality."
        >
          <Btn href="/contact">Start a project</Btn>
          <Btn href="/about" mod="btn--line">How we work</Btn>
        </PageHead>

        <section className="section section--sm wrap">
          <div className="filters" data-reveal="">
            {FILTERS.map(([key, text]) => (
              <button
                key={key}
                type="button"
                className={`filter${filter === key ? ' on' : ''}`}
                onClick={() => setFilter(key)}
              >
                {text}
              </button>
            ))}
          </div>

          <div className="cases" data-stagger="80" ref={grid}>
            {d.projects.map((p, i) => (
              <CaseCard p={p} eager={i < 3} hidden={!matches(p, filter)} key={p.slug} />
            ))}
          </div>
        </section>

        <section className="dark">
          <div className="section wrap">
            <Head
              label="Across the portfolio"
              title={<>What the work<br />adds up to</>}
              lead="Every project here started with an operational problem and ended with something its owner could take to a board."
            />
            <Metrics items={d.metrics} />
          </div>
        </section>

        <LogoSection label="Some of our clients" items={d.clients} mod="logos--rev logos--slow logos--color" />
      </main>
      <Cta />
    </>
  );
}
