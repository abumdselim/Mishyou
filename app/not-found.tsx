import Link from 'next/link';
import { CompassIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <main className="error-page container">
      <div>
        <p className="error-page__icon" aria-hidden="true">
          <CompassIcon />
        </p>
        <p className="h5-label">(404)</p>
        <h1 className="h1">Lost?</h1>
        <p className="p-big text-soft" style={{ maxWidth: '22em', marginTop: '1em' }}>
          The page wandered off. Let&apos;s get you back.
        </p>
        <p style={{ marginTop: '2em' }}>
          <Link href="/" className="btn-click" data-transition-label="Home">
            <span className="btn-fill" aria-hidden="true" />
            <span data-magnetic-label>Back home</span>
          </Link>
        </p>
      </div>
    </main>
  );
}
