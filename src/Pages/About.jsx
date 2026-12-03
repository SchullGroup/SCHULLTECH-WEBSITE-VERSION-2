import * as d from '../data/site';
import { useMeta } from '../hooks';
import Cta from '../components/Cta';
import {
  Btn, Cells, Figure, Head, LogoSection, Metrics, PageHead, Steps, TeamGrid, WhyRows,
} from '../components/ui';

const disciplines = [
  { title: 'Strategy & architecture', text: 'Principal architects and consultants who shape the roadmap and stay accountable for it through delivery.' },
  { title: 'Engineering', text: 'Cloud, platform, software and data engineers working in one pod — no hand-offs between disciplines.' },
  { title: 'Security & assurance', text: 'Network defence, information assurance and compliance specialists embedded from the first sprint.' },
  { title: 'Delivery & PMaaS', text: 'Delivery leads who run the cadence, the metrics and the reporting your board needs to see.' },
];

export default function About() {
  useMeta(
    'About Us',
    'We are the digital business transformation partner of choice — human-centred design, senior engineers, and a hand-over that leaves your team stronger.',
  );

  return (
    <>
      <main>
        <PageHead
          crumbs={[{ label: 'About Us' }]}
          lines={['The partner that', <>stays for the <span className="mark">hard part</span></>]}
          lead="We pride ourselves on being the digital business transformation partner of choice — utilising human-centred design and a customer-focused approach to bring about the disruptive power of technology that helps our partners improve their operational effectiveness."
          leadStyle={{ maxWidth: '64ch' }}
        >
          <Btn href="/contact">Book a consultation</Btn>
          <Btn href="/services" mod="btn--line">View our services</Btn>
        </PageHead>

        <section className="wrap">
          <Figure src="/assets/img/hero.png" alt="The SchullTech team at work in Lagos" eager />
        </section>

        <section className="section wrap">
          <Metrics items={d.metrics} />
        </section>

        {/* ============================= CORE VALUES ============================ */}
        <section className="section wrap">
          <Head label="Our core values" title="What we believe in" lead={d.valuesIntro}>
            <div className="btns" data-reveal="">
              <Btn href={d.site.brochure} mod="btn--line">View our brochure</Btn>
            </div>
          </Head>
          <Cells items={d.values} cols={2} />
        </section>

        {/* ============================== APPROACH ============================== */}
        <section className="dark">
          <div className="section wrap">
            <Head
              label="Our approach"
              title={<>Diagnose. Design.<br />Build. Hand over.</>}
              lead="Our intelligent design-build framework runs the same way whatever the scale of the programme."
            />
            <Steps items={d.steps} />
            <div style={{ paddingTop: 'var(--s11)' }}>
              <WhyRows items={d.whyUs} />
            </div>
          </div>
        </section>

        {/* ================================ TEAM ================================ */}
        <section className="section wrap">
          <Head label="Our team" title="Meet the Team." lead={d.teamIntro} />

          <TeamGrid team={d.team} eager />

          <div style={{ marginTop: 'var(--s11)' }}>
            <Cells items={disciplines} cols={4} />
          </div>
        </section>

        <LogoSection label="Some of our clients" items={d.clients} mod="logos--rev logos--slow logos--color" />
        <LogoSection label="Industry partners" items={d.partners} mod="logos--color" />
      </main>
      <Cta />
    </>
  );
}
