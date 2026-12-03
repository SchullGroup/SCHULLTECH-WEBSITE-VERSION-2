import * as d from '../data/site';
import { useMeta } from '../hooks';
import Cta from '../components/Cta';
import {
  ALink, Banner, Btn, CaseCard, Head, Img, Label, PageHead, size,
} from '../components/ui';

/* Text fields may be a single paragraph or several (an array). */
const paras = (t) => (Array.isArray(t) ? t : [t]).map((x) => <p key={x}>{x}</p>);

/* One template for every case study. Optional fields: `link` (live site),
   `features` (a list), and `solution` as either a list or a paragraph. */
export default function CaseStudy({ p }) {
  useMeta(`${p.name} — Case Study`, p.blurb);
  const others = d.caseStudies.filter((o) => o.slug !== p.slug).slice(0, 3);
  const cats = d.categories.filter(([key]) => p.cat.includes(key)).map(([, label]) => label);

  return (
    <>
      <main>
        <PageHead
          crumbs={[{ label: 'Portfolio', href: '/portfolio' }, { label: p.name }]}
          before={(
            <div style={{ display: 'flex', gap: 'var(--s2)', flexWrap: 'wrap' }} data-reveal="">
              <span className="chip chip--navy">{p.sector}</span>
              {cats.map((c) => <span className="chip" key={c}>{c}</span>)}
            </div>
          )}
          lines={[p.name]}
          lead={p.blurb}
        >
          <Btn href="/contact">Start a project like this</Btn>
          <Btn href="/portfolio" mod="btn--line">All case studies</Btn>
        </PageHead>

        <section className="wrap">
          <Banner src={p.img} alt={p.name} />
        </section>

        <section className="section section--sm wrap">
          <div className="split split--prose">
            <div className="prose" data-reveal="">
              <Label>Project overview</Label>
              {paras(p.overview)}
              <h3>The challenge</h3>
              {paras(p.challenge)}
              {p.features && (
                <>
                  <h3>Core features</h3>
                  <ul>{p.features.map((f) => <li key={f}><span>{f}</span></li>)}</ul>
                </>
              )}
              <h3>Targeted audience</h3>
              {paras(p.audience)}
              <h3>The solution</h3>
              {Array.isArray(p.solution)
                ? <ul>{p.solution.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
                : paras(p.solution)}
            </div>
            <aside>
              <div className="aside" data-reveal="">
                <Label>At a glance</Label>
                <h3 className="d4">{p.name}</h3>
                <dl>
                  <div><dt>Sector</dt><dd>{p.sector}</dd></div>
                  <div><dt>Disciplines</dt><dd>Product design · Engineering · Cloud · Data</dd></div>
                  <div><dt>Delivery</dt><dd>Agile, two-week increments</dd></div>
                </dl>
                <Btn href="/contact">Book a consultation</Btn>
                {p.link && <Btn href={p.link} mod="btn--line">Visit website</Btn>}
              </div>
            </aside>
          </div>
        </section>

        <section className="section section--sm wrap">
          <Label>The product</Label>
          <div className="grid g2" style={{ '--g': 'var(--s6)', paddingTop: 'var(--s7)' }} data-stagger="90">
            {p.shots.map((src, i) => {
              const sz = size(src);
              return (
                <figure data-reveal="" key={src}>
                  <div className="fig fig--pad" style={sz ? { maxWidth: sz.w + 80, marginInline: 'auto' } : undefined}>
                    <Img src={src} alt={`${p.name} interface`} />
                  </div>
                  <figcaption className="figcap">{p.name} — screen 0{i + 1}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section className="section wrap">
          <Head label="More work" title="Next case study">
            <div data-reveal=""><ALink href="/portfolio">View all</ALink></div>
          </Head>
          <div className="cases" data-stagger="90">
            {others.map((o) => <CaseCard p={o} key={o.slug} />)}
          </div>
        </section>
      </main>
      <Cta
        kick="Your project next"
        title={<>Got a platform that needs <span className="mark">building</span>?</>}
        text="Tell us where the operation leaks. We start with a diagnostic and come back with a costed plan."
      />
    </>
  );
}
