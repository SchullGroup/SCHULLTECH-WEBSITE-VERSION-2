import { useMeta } from '../hooks';
import { Btn, PageHead } from '../components/ui';

export default function NotFound() {
  useMeta('Page not found', 'The page you were looking for has moved or no longer exists.');
  return (
    <main>
      <PageHead
        crumbs={[{ label: 'Not found' }]}
        lines={['This page has', <>moved or <span className="mark">gone</span></>]}
        lead="The link you followed may be from our previous site. Everything we do is still here — start from the home page or get in touch."
      >
        <Btn href="/">Back to home</Btn>
        <Btn href="/contact" mod="btn--line">Let’s talk</Btn>
      </PageHead>
      <section className="section" />
    </main>
  );
}
