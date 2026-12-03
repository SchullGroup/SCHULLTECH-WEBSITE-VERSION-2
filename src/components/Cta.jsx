import { Btn, Label } from './ui';
import { BgVideo } from './media';

/* Closing call-to-action band, with a background loop under a dark scrim. */
export default function Cta({
  kick = 'Let’s talk',
  title = <>Tell us where the <span className="mark">operation</span> leaks.</>,
  text = 'Interested in transforming your business for optimal efficiency through a digital approach? Collaborate with us today.',
  primary = ['Book a consultation', '/contact'],
  secondary = ['See our services', '/services'],
}) {
  return (
    <section className="cta dark">
      <div className="cta__bg" aria-hidden="true">
        <img src="/assets/img/cta-poster.jpg" alt="" loading="lazy" decoding="async" />
        <BgVideo src="/assets/video/cta-loop.mp4" />
      </div>
      <div className="wrap">
        <div className="cta__in">
          <Label>{kick}</Label>
          <h2 className="d2 cta__t" data-reveal="">{title}</h2>
          <p className="lead" data-reveal="" style={{ '--d': '60ms' }}>{text}</p>
          <div className="btns" data-reveal="" style={{ '--d': '120ms' }}>
            <Btn href={primary[1]}>{primary[0]}</Btn>
            <Btn href={secondary[1]} mod="btn--line">{secondary[0]}</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
