import { Fragment, useState } from 'react';
import * as d from '../data/site';
import { useMeta } from '../hooks';
import { Arrow, Check } from '../components/icons';
import {
  Accordion, Head, Label, PageHead, Steps,
} from '../components/ui';

/* Enquiries go to the same mailing endpoint the previous site used. */
const MAILING_API = 'https://r150n7ncna.execute-api.us-east-1.amazonaws.com/prod/mailing';

const nextSteps = [
  { n: '01', t: 'We reply within a day', d: 'A real person from the practice, not a sales sequence — usually with two or three questions.' },
  { n: '02', t: 'A 45-minute working call', d: 'We go through the operation, the constraints and the number you need to move.' },
  { n: '03', t: 'A costed next step', d: 'Usually a short diagnostic with a fixed price and a roadmap you own either way.' },
  { n: '04', t: 'Delivery starts', d: 'A senior pod begins two-week increments against the roadmap we agreed.' },
];

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

function buildEmail(fd) {
  const rows = [
    ['Name', fd.get('name')],
    ['Company', fd.get('company')],
    ['Email', fd.get('email')],
    ['Phone', fd.get('phone')],
    ['Budget', fd.get('budget')],
    ['Interested in', fd.getAll('interest').join(', ')],
  ];
  return [
    ...rows.map(([k, v]) => `<p><b>${k}:</b> ${escape(v || '—')}</p>`),
    '<h4><b>MESSAGE:</b></h4>',
    `<p>${escape(fd.get('message') || '').replace(/\n/g, '<br>')}</p>`,
  ].join('\n');
}

function EnquiryForm() {
  // idle | sending | sent | error | invalid
  const [status, setStatus] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    if (!String(fd.get('name') || '').trim() || !/^\S+@\S+\.\S+$/.test(email) || !String(fd.get('message') || '').trim()) {
      setStatus('invalid');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(MAILING_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          config: { fromEmailAddress: 'schull.io@schull.io', toEmailAddress: d.site.email },
          body: {
            subject: `New enquiry — ${fd.get('name')}`,
            message: buildEmail(fd),
          },
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <>
      <form className="form" noValidate onSubmit={onSubmit}>
        <div className="f2">
          <div className="f"><label htmlFor="name">Full name</label><input id="name" name="name" type="text" placeholder="Your name" required /></div>
          <div className="f"><label htmlFor="company">Company</label><input id="company" name="company" type="text" placeholder="Organisation" /></div>
        </div>
        <div className="f2">
          <div className="f"><label htmlFor="email">Work email</label><input id="email" name="email" type="email" placeholder="you@company.com" required /></div>
          <div className="f"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" placeholder="+234 …" /></div>
        </div>

        <div className="f">
          <label>What do you need help with?</label>
          <div className="picks">
            {d.services.map((s, i) => (
              <Fragment key={s.slug}>
                <input type="checkbox" id={`i${i}`} name="interest" value={s.short} />
                <label htmlFor={`i${i}`}>{s.short}</label>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="f">
          <label htmlFor="budget">Indicative budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under $25k</option>
            <option>$25k – $100k</option>
            <option>$100k – $500k</option>
            <option>$500k+</option>
          </select>
        </div>

        <div className="f">
          <label htmlFor="message">What are you trying to change?</label>
          <textarea id="message" name="message" placeholder="The problem, the deadline, who it affects…" required />
        </div>

        <div className="btns" style={{ paddingTop: 'var(--s2)' }}>
          <button className="btn" type="submit" disabled={status === 'sending'}>
            <span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span><Arrow />
          </button>
          <span className="small">We reply to every enquiry within one working day.</span>
        </div>
      </form>

      <div className={`form-ok${status === 'sent' ? ' on' : ''}`} style={{ marginTop: 'var(--s5)' }} role="status">
        <Check />
        <span>Thanks — your enquiry is with us. We’ll be in touch within one working day.</span>
      </div>
      <div
        className={`form-ok form-ok--err${status === 'error' || status === 'invalid' ? ' on' : ''}`}
        style={{ marginTop: 'var(--s5)' }}
        role="alert"
      >
        <span>
          {status === 'invalid'
            ? 'Please add your name, a valid email address and a short message.'
            : <>Sorry — that didn’t send. Please try again, or email <a href={`mailto:${d.site.email}`} style={{ textDecoration: 'underline' }}>{d.site.email}</a> directly.</>}
        </span>
      </div>
    </>
  );
}

const Lines = ({ lines }) => lines.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>);

export default function Contact() {
  useMeta(
    "Let's talk",
    'Interested in transforming your business for optimal efficiency through a digital approach? Collaborate with SchullTech today.',
  );

  return (
    <main>
      <PageHead
        crumbs={[{ label: 'Let’s talk' }]}
        lines={['Tell us what is', <>slowing you <span className="mark">down</span></>]}
        lead="Interested in transforming your business for optimal efficiency through a digital approach? Collaborate with us today. SchullTech is committed to helping as many businesses as possible record success in their industries through quality technological approaches."
      />

      {/* ============================ FORM + INFO ============================= */}
      <section className="section section--sm wrap">
        <div className="split split--wide-l">
          <div data-reveal="">
            <Label>Project enquiry</Label>
            <h2 className="d3" style={{ padding: 'var(--s5) 0 var(--s8)' }}>Start a conversation</h2>
            <EnquiryForm />
          </div>

          <aside data-reveal="">
            <Label>Find us</Label>
            <dl className="info" style={{ marginTop: 'var(--s5)' }}>
              <div className="info__r"><dt>Nigeria office</dt><dd><Lines lines={d.site.address} /></dd></div>
              <div className="info__r"><dt>USA office</dt><dd><Lines lines={d.site.addressUS} /></dd></div>
              <div className="info__r"><dt>Email</dt><dd><a href={`mailto:${d.site.email}`}>{d.site.email}</a></dd></div>
              <div className="info__r"><dt>Phone</dt><dd><a href={d.site.phoneHref}>{d.site.phone}</a></dd></div>
              <div className="info__r"><dt>Opening hours</dt><dd>{d.site.hours}</dd></div>
              <div className="info__r"><dt>Training enquiries</dt><dd><a href={d.site.training} target="_blank" rel="noopener">schull.io</a></dd></div>
              <div className="info__r">
                <dt>Follow</dt>
                <dd>
                  <a href={d.site.social.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                  {' · '}
                  <a href={d.site.social.instagram} target="_blank" rel="noopener">Instagram</a>
                  {' · '}
                  <a href={d.site.social.x} target="_blank" rel="noopener">X</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* =========================== WHAT HAPPENS NEXT ======================== */}
      <section className="dark">
        <div className="section wrap">
          <Head
            label="What happens next"
            title={<>Three replies,<br />then a plan</>}
            lead="You will receive an email with appointment details after completing your booking, and may be asked to complete a brief questionnaire."
          />
          <Steps items={nextSteps} />
        </div>
      </section>

      {/* ================================ FAQ ================================= */}
      <section className="section wrap">
        <Head label="Questions" title={<>Answered<br />in advance</>} />
        <Accordion items={d.faqs} />
      </section>
    </main>
  );
}
