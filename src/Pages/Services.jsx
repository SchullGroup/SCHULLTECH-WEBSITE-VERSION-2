import * as d from '../data/site';
import { useMeta } from '../hooks';
import Cta from '../components/Cta';
import ServiceCarousel from '../components/ServiceCarousel';
import {
  Accordion, Btn, Head, PageHead, Steps,
} from '../components/ui';

export default function Services() {
  useMeta(
    'Our Services',
    'Cloud, AI, security, data, software engineering, agile transformation, DevOps and IT consulting — eight practices delivered by one accountable team.',
  );

  return (
    <>
      <main>
        <PageHead
          crumbs={[{ label: 'Our Services' }]}
          lines={['Enterprise-grade', <>work from <span className="mark">one team</span></>]}
          lead="At SchullTech we deliver proven, enterprise-grade solutions through our intelligent design-build framework. Our services combine innovation, security and agility to help businesses thrive in a digitally driven world."
        >
          <Btn href="/contact">Book a consultation</Btn>
          <Btn href="/portfolio" mod="btn--line">See the work</Btn>
        </PageHead>

        {/* ============================ ALL PRACTICES =========================== */}
        <section className="section">
          <div className="wrap">
            <Head
              label="Capabilities"
              title={<>Eight practices.<br />One team.</>}
              lead="Each practice has a dedicated page with the detail, the deliverables and what we hold ourselves to. They are designed to be bought together, because that is how they work best."
            />
          </div>
          <ServiceCarousel services={d.services} />
        </section>

        {/* =========================== DELIVERY MODEL =========================== */}
        <section className="dark">
          <div className="section wrap">
            <Head
              label="Delivery model"
              title={<>How an engagement<br />actually runs</>}
              lead="You will receive an email with appointment details after booking, and may be asked to complete a short questionnaire so the first call is useful rather than introductory."
            />
            <Steps items={d.steps} />
          </div>
        </section>

        {/* ================================ FAQ ================================= */}
        <section className="section wrap">
          <Head
            label="Common questions"
            title={<>Before you<br />get in touch</>}
            lead="If your question is not here, ask it directly — we answer every enquiry ourselves."
          />
          <Accordion items={d.faqs} />
        </section>
      </main>
      <Cta />
    </>
  );
}
