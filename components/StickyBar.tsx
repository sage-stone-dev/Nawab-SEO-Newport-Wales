import { SITE, waLink } from '@/lib/site';

// Mobile-only bottom bar: one thumb tap to start a conversation.
export default function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-ink/10 bg-paper/95 p-2 backdrop-blur md:hidden">
      <a
        href={waLink('Hi Nawab, I would like a free local SEO audit for my Newport business.')}
        className="btn btn-wa !min-h-[46px] !rounded-lg !px-3 !py-2 text-sm"
      >
        WhatsApp
      </a>
      <a href={`mailto:${SITE.email}`} className="btn btn-primary !min-h-[46px] !rounded-lg !px-3 !py-2 text-sm">
        Email
      </a>
    </div>
  );
}
