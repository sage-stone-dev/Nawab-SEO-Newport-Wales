import type { Metadata } from 'next';
import AuditForm from '@/components/AuditForm';
import JsonLd from '@/components/JsonLd';
import { SITE, waLink } from '@/lib/site';
import { graph, pageSchema, breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact | Free Local SEO Audit for Newport Businesses',
  description: 'Ask for a free local SEO audit for your Newport business. WhatsApp +92 330 6418738 or email Nawab Khan. A real reply from a real person.',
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
      <section className="wrap mt-16 grid gap-12 md:grid-cols-2" aria-labelledby="next-h">
        <div>
          <h2 id="next-h" className="font-display text-2xl font-extrabold">What happens after you write</h2>
          <ol className="mt-5 space-y-4">
            {[
              ['I read your message', 'I look at your link and what you sell. If something is missing, I ask one or two short questions.'],
              ['I check how you show up', 'I search the way your customers do, then look at your profile, site and listings.'],
              ['You get a short list', 'It says what to fix first, in plain English. You can use it yourself or ask me to do it.'],
            ].map(([t, d], n) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-usk font-display font-bold text-white">{n + 1}</span>
                <div><p className="font-display text-lg font-bold">{t}</p><p className="mt-1 leading-relaxed text-ink/75">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-display text-2xl font-extrabold">Helpful to send me</h2>
          <ul className="prose-lite mt-5">
            <li>Your website link, or your Google Business Profile link if you have one</li>
            <li>The area you serve and the one or two things you most want to be found for</li>
            <li>Your best-selling job or service</li>
            <li>Names of one or two competitors you keep seeing</li>
          </ul>
          <h2 className="mt-8 font-display text-2xl font-extrabold">Time zones</h2>
          <p className="mt-3 max-w-[48ch] leading-relaxed text-ink/75">
            Pakistan is five hours ahead of the UK in winter and four hours ahead in summer. Messages are easiest. For a call, suggest a time that suits you and I will
            fit around it.
          </p>
        </div>
      </section>
      <section className="wrap mt-16" aria-labelledby="where-h">
        <h2 id="where-h" className="font-display text-2xl font-extrabold">The area I work in</h2>
        <p className="mt-2 max-w-[62ch] text-ink/75">I work online from Pakistan, so there is no shop to visit. Everything happens on WhatsApp, email and video calls. My focus is Newport and the area around it.</p>
        <div className="mt-6 overflow-hidden rounded-3xl border border-ink/10 shadow-[0_12px_32px_-18px_rgba(11,27,58,.25)]">
          <iframe
            title="Map of Newport, Wales, the area Nawab Khan works in"
            src="https://maps.google.com/maps?q=Newport,+Wales&z=11&output=embed"
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block border-0"
          />
        </div>
      </section>
    </>
  );
}
