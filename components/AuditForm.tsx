'use client';
import { useState } from 'react';
import { SITE, waLink } from '@/lib/site';

// No backend needed: builds a WhatsApp message or an email from the form.
export default function AuditForm() {
  const [v, setV] = useState({ name: '', site: '', type: '', area: 'Newport' });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  const msg = `Hi Nawab, I would like a free local SEO audit.
Name: ${v.name || '-'}
Business type: ${v.type || '-'}
Website or Google Business Profile link: ${v.site || '-'}
Area: ${v.area || '-'}`;

  const field = 'mt-1 w-full min-h-[48px] rounded-lg border-2 border-ink/15 bg-white px-4 py-2 text-base outline-none focus:border-usk';

  return (
    <form
      className="space-y-4 rounded-2xl bg-white p-5 shadow-[0_1px_0_rgba(16,36,43,.12)] sm:p-7"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className="block text-sm font-semibold">
        Your name
        <input className={field} value={v.name} onChange={set('name')} autoComplete="name" />
      </label>
      <label className="block text-sm font-semibold">
        Business type
        <input className={field} value={v.type} onChange={set('type')} placeholder="e.g. plumber, dentist, restaurant" />
      </label>
      <label className="block text-sm font-semibold">
        Website or Google Business Profile link
        <input className={field} value={v.site} onChange={set('site')} inputMode="url" placeholder="https://" />
      </label>
      <label className="block text-sm font-semibold">
        Area you serve
        <input className={field} value={v.area} onChange={set('area')} />
      </label>
      <div className="grid gap-3 pt-2 sm:grid-cols-2">
        <a href={waLink(msg)} className="btn btn-wa">Send on WhatsApp</a>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent('Free local SEO audit request')}&body=${encodeURIComponent(msg)}`}
          className="btn btn-ghost"
        >
          Send by email
        </a>
      </div>
      <p className="text-xs text-ink/60">Opens WhatsApp or your email app with your details filled in. Nothing is stored on this site.</p>
    </form>
  );
}
