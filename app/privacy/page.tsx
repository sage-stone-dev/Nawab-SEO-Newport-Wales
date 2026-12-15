import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How this website handles your data.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
};

export default function Privacy() {
  return (
    <section className="wrap pt-12">
      <h1 className="font-display text-4xl font-extrabold">Privacy policy</h1>
      <p className="mt-2 text-sm text-ink/60">Last updated {SITE.updated}</p>
      <div className="prose-lite mt-8 text-[17px]">
        <p>This site is run by Nawab Khan. This page explains what happens to your information when you use it.</p>
        <h2 className="mb-2 mt-8 font-display text-xl font-bold">What the contact form does</h2>
        <p>
          The audit form does not store anything on this website. When you press a button, it opens WhatsApp or your email app with the
          details you typed already filled in. You choose whether to send the message.
        </p>
        <h2 className="mb-2 mt-8 font-display text-xl font-bold">If you contact me</h2>
        <p>
          If you send a message, I receive your name, contact details and anything you write. I use it only to reply and to provide the
          service you ask about, and I do not sell or share it for marketing.
        </p>
        <h2 className="mb-2 mt-8 font-display text-xl font-bold">Analytics and cookies</h2>
        <p>
          This site may use privacy-friendly analytics to see which pages are visited. If analytics or cookies that need consent are
          added, a cookie notice will be shown first.
        </p>
        <h2 className="mb-2 mt-8 font-display text-xl font-bold">Your rights</h2>
        <p>
          Under UK GDPR you can ask to see, correct or delete the personal data I hold about you. Email{' '}
          <a className="font-semibold text-usk underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </div>
    </section>
  );
}
