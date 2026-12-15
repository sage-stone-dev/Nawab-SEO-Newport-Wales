import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap py-24">
      <h1 className="font-display text-4xl font-extrabold sm:text-5xl">This page does not exist</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-ink/75">The link may be old or mistyped. Try one of these pages instead.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/services" className="btn btn-ghost">See services</Link>
        <Link href="/contact" className="btn btn-ghost">Get a free audit</Link>
      </div>
    </section>
  );
}
