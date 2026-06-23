import Link from 'next/link';
import Icon from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="bg-mesh">
      <div className="container-tight flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">404</span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink-900">
          We couldn’t find that page
        </h1>
        <p className="mt-3 max-w-md text-ink-500">
          The page you’re looking for may have moved or no longer exists. Let’s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
            Back to home
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
