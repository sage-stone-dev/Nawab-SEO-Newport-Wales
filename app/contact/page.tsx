import type { Metadata } from 'next';
import AuditForm from '@/components/AuditForm';
import JsonLd from '@/components/JsonLd';
import { SITE, waLink } from '@/lib/site';
import { graph, pageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact | Free Local SEO Audit for Newport Businesses',
  description: 'Ask for a free local SEO audit for your Newport business. WhatsApp +92 330 6418738 or email Nawab Khan. A real reply, usually within a working day.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <JsonLd
        data={graph(
          pageSchema('ContactPage', '/contact', 'Contact Nawab Khan', 'Ask for a free local SEO audit.'),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
        )}
      />
      <section className="wrap grid gap-10 pt-12 md:grid-cols-2">
        <div>
          <h1 className="max-w-[16ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">Let&apos;s have a look at your business.</h1>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink/80">
            Tell me a little about what you do. I will check how you show up on Google and send you a short, plain list of what to fix first.
            It is free, and you do not have to buy anything.
          </p>
          <h2 className="mt-8 font-display text-lg font-bold">What the free audit covers</h2>
          <ul className="prose-lite mt-3">
            <li>Your Google Business Profile: categories, services, photos, posts and reviews</li>
            <li>Your website: speed on a phone, titles, headings and local pages</li>
            <li>Whether your name, address and phone match everywhere</li>
            <li>The three businesses currently winning your main search</li>
            <li>How ChatGPT, Gemini and Perplexity talk about businesses like yours</li>
            <li>A ranked fix list, quick wins first</li>
          </ul>
          <ul className="mt-8 space-y-4">
            <li>
              <a className="btn btn-wa w-full sm:w-auto" href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')}>
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a className="font-semibold text-usk underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
          <p className="mt-8 max-w-[48ch] text-sm text-ink/65">
            I work online from Pakistan and serve Newport and South Wales. Calls and video chats can be set up at UK-friendly times. Diolch for getting in touch!
          </p>
        </div>
        <AuditForm />
      </section>
    </>
  );
}
