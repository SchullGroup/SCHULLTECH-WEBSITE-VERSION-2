import { Link } from 'react-router-dom';
import * as d from '../data/site';
import { useMeta } from '../hooks';
import Cta from '../components/Cta';
import {
  Banner, Btn, Head, Label, PageHead, pad,
} from '../components/ui';

/* One template for all eight practices. */
export default function ServicePage({ s }) {
  useMeta(s.name, s.blurb);
  const idx = d.services.indexOf(s);
  const others = d.services.filter((o) => o.slug !== s.slug).slice(0, 4);

  return (
    <>
      <main>
        <PageHead
          crumbs={[{ label: 'Our Services', href: '/services' }, { label: s.short }]}
          lines={[s.name]}
          lead={s.lead}
        >
          <Btn href="/contact">Book a consultation</Btn>
          <Btn href="/services" mod="btn--line">All services</Btn>
        </PageHead>

        <section className="wrap">
          <Banner src={s.img} alt={s.short} />
        </section>

        <section className="section wrap">
          <div className="metrics" data-stagger="80">
            {s.bullets.map((b, i) => (
              <div className="metric" data-reveal="" key={b}>
                <div className="metric__top">
                  <Label mod="label--plain">Principle</Label>
                  <span className="label label--num">0{i + 1}</span>
                </div>
                <p className="metric__d" style={{ fontSize: '1.125rem', color: 'var(--ink)', lineHeight: 1.35, letterSpacing: '-.022em' }}>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--sm wrap">
          <div className="split split--prose">
            <div className="prose" data-reveal="">
              <Label>Overview</Label>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              <h3>What we deliver</h3>
              <ul>{s.points.map((p) => <li key={p}><span>{p}</span></li>)}</ul>
            </div>
            <aside>
              <div className="aside" data-reveal="">
                <Label>Practice</Label>
                <h3 className="d4">{s.short}</h3>
                <dl>
                  <div><dt>Discipline</dt><dd>{pad(idx + 1)} of {d.services.length}</dd></div>
                  <div><dt>Typical start</dt><dd>2–3 week diagnostic</dd></div>
                  <div><dt>Delivery</dt><dd>Two-week increments</dd></div>
                  <div><dt>Hand-over</dt><dd>Platform, runbooks, training</dd></div>
                </dl>
                <Btn href="/contact">Scope this work</Btn>
              </div>
            </aside>
          </div>
        </section>

        <section className="dark">
          <div className="section wrap">
            <Head
              label="Related practices"
              title={<>Rarely bought<br />on its own</>}
              lead={`${s.short} works best alongside the practices it depends on. We staff them as one team.`}
            />
            <div className="why" data-stagger="60">
              {others.map((o, i) => (
                <Link className="why__row" to={`/${o.slug}`} data-reveal="" key={o.slug}>
                  <span className="why__n">0{i + 1}</span>
                  <span className="why__t">{o.name}</span>
                  <span className="why__tag">Explore</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Cta
        kick={s.short}
        title={<>Let’s scope your <span className="mark">{s.short.toLowerCase()}</span> work.</>}
        text="A short diagnostic, a costed roadmap and a delivery team that stays accountable for the number."
      />
    </>
  );
}
