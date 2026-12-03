import { useEffect, useRef, useState } from 'react';
import * as d from '../data/site';
import { REDUCED, useMeta } from '../hooks';
import { BgVideo, SoundVideo } from '../components/media';
import Cta from '../components/Cta';
import ServiceCarousel from '../components/ServiceCarousel';
import {
  ALink, Btn, CaseCard, Head, Label, LogoSection, Metrics, TeamGrid, WhyRows,
} from '../components/ui';

/* The fused headline: an identical blurred copy behind the real text so
   the marked words merge into one continuous shape (see #fuse in Layout). */
const heroTitle = (
  <>We are your <span className="mark">Digital</span><br /><span className="mark">Transformation</span> Partner</>
);

/* Benefits tabs: auto-advance every 4.2s while on screen; a click resets
   the timer. */
function Benefits() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [tick, setTick] = useState(0);
  const root = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver((es) => es.forEach((e) => setVisible(e.isIntersecting)), { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || REDUCED) return undefined;
    const t = setInterval(() => setActive((i) => (i + 1) % d.benefits.length), 4200);
    return () => clearInterval(t);
  }, [visible, tick]);

  return (
    <div className="ben" ref={root}>
      <div className="ben__nav">
        {d.benefits.map((b, n) => (
          <button
            key={b.n}
            className={`ben__btn${n === active ? ' on' : ''}`}
            type="button"
            onClick={() => { setActive(n); setTick((t) => t + 1); }}
          >
            <i>{b.n}</i><b>{b.tab}</b>
          </button>
        ))}
      </div>
      <div className="ben__panels">
        {d.benefits.map((b, n) => (
          <div className={`ben__panel${n === active ? ' on' : ''}`} key={b.n}>
            <h3>{b.t}</h3>
            <p>{b.d}</p>
            <ul className="ben__points">
              {b.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  useMeta(
    'Digital Transformation Partner',
    'SchullTech combines digital expertise with deep industry knowledge to deliver cloud, software, data, AI and security programmes that change how businesses operate.',
  );

  return (
    <>
      <main>
        {/* ================================ HERO ================================ */}
        <section className="hero">
          <div className="hero__copy">
            <h1 className="d1 hero__title fuse" data-reveal="">
              <span className="fuse__bg" aria-hidden="true">{heroTitle}</span>
              <span className="fuse__fg">{heroTitle}</span>
            </h1>
            <p className="lead hero__lead" data-reveal="" style={{ '--d': '120ms' }}>
              We combine digital expertise with an in-depth knowledge of industry operations to enable
              meaningful transformation and business process modernisation.
            </p>
            <div className="btns hero__btns" data-reveal="" style={{ '--d': '180ms' }}>
              <Btn href="/contact">Book a consultation</Btn>
              <Btn href="/portfolio" mod="btn--line">See our work</Btn>
            </div>
          </div>

          {/* The loop is the whole panel: cards, node and wiring are rendered
              into the video. The still is a frame from the same video, used for
              first paint and wherever the loop is not loaded. */}
          <div className="hero__panel">
            <div className="hero__art">
              <img
                src="/assets/img/hero-poster.jpg"
                alt="SchullTech transformation programme dashboard"
                width="1366"
                height="1202"
                loading="eager"
                decoding="async"
              />
              <BgVideo src="/assets/video/hero-loop.mp4" />
            </div>
          </div>
        </section>

        <section className="wrap">
          <Metrics items={d.metrics} />
        </section>

        <LogoSection label="Industry partners" items={d.partners} mod="logos--color" />

        {/* ============================= STATEMENT ============================== */}
        <section className="section wrap">
          <div className="split split--center">
            <div className="stack stack--loose">
              <Label>Who we are</Label>
              <h2 className="d2 statement" data-reveal="">
                One partner turns every system into a <span className="mark">clear path</span> toward lasting change
              </h2>
              <p className="lead statement__body" data-reveal="" style={{ '--d': '80ms' }}>
                At SchullTech we are your trusted partner in digital business transformation. We combine
                human-centred design with a customer-first mindset to deliver innovative technology solutions
                that drive operational excellence and lasting impact — empowering organisations with agile,
                scalable systems that fuel growth in a rapidly evolving digital landscape.
              </p>
              <div className="btns" data-reveal="" style={{ '--d': '140ms' }}>
                <Btn href="/about" mod="btn--line">Learn more about us</Btn>
              </div>
            </div>
            <SoundVideo
              src="/assets/video/intro.mp4"
              poster="/assets/img/intro-poster.jpg"
              label="SchullTech at work"
            />
          </div>
        </section>

        {/* ============================== SERVICES ============================== */}
        <section className="section">
          <div className="wrap">
            <Head
              label="Services"
              title="Enterprise-grade work, built to move the number"
              lead="We deliver proven solutions through our intelligent design-build framework. Our services combine innovation, security and agility to help businesses thrive in a digitally driven world."
            >
              <div data-reveal=""><ALink href="/services">All services</ALink></div>
            </Head>
          </div>
          <ServiceCarousel services={d.services} />
        </section>

        {/* =============================== WHY US =============================== */}
        <section className="dark">
          <div className="section wrap">
            <Head
              label="Why choose us"
              title={<>Same budget.<br />Different arithmetic.</>}
              lead="Most firms sell activity. We sell the outcome it was supposed to produce — and we staff the account with the people who pitched it."
            />
            <WhyRows items={d.whyUs} />
          </div>
        </section>

        {/* ============================ HOW IT WORKS ============================ */}
        <section className="section wrap">
          <Head
            label="How it works"
            title={<>From operational gap<br />to working system</>}
            lead="The same four steps run on a two-week diagnostic and a three-year programme. Only the scale changes."
          />
          {/* Each step sticks a little lower than the last, so they pile up. */}
          <div className="stacked">
            {d.steps.map((s, i) => (
              <article className="stacked__card" style={{ '--i': i }} key={s.n}>
                <span className="stacked__n">{s.n}</span>
                <div className="stacked__body">
                  <h3 className="d3">{s.t}</h3>
                  <p className="lead">{s.d}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============================== BENEFITS ============================== */}
        <section className="section wrap">
          <Head
            label="Benefits"
            title="Core advantages"
            lead="What clients tell us actually changed once the programme landed."
          />
          <Benefits />
        </section>

        {/* ============================= CASE STUDIES =========================== */}
        <section className="section wrap">
          <Head
            label="Case studies"
            title={<>Platforms we built<br />and shipped</>}
            lead="Our team finds operational holes in businesses and provides highly regarded digital solutions, evaluating every business and tailoring the answer to it."
          >
            <div data-reveal=""><ALink href="/portfolio">All case studies</ALink></div>
          </Head>
          <div className="cases" data-stagger="90">
            {[d.projects[0], d.projects[1], d.projects[5]].map((p) => <CaseCard p={p} key={p.slug} />)}
          </div>
        </section>

        <LogoSection label="Some of our clients" items={d.clients} mod="logos--rev logos--slow logos--color" />

        {/* ============================== THE TEAM ============================== */}
        <section className="section wrap">
          <Head label="Our team" title={<>The people who<br />do the work</>} lead={d.teamIntro}>
            <div data-reveal=""><ALink href="/about">Meet the team</ALink></div>
          </Head>
          <TeamGrid team={d.team} />
        </section>
      </main>
      <Cta />
    </>
  );
}
