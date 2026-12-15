import { ImageResponse } from 'next/og';

export const alt = 'Nawab Khan, Local SEO Newport';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#10242B', color: '#F4F6F5' }}>
        <div style={{ fontSize: 34, color: '#F0B429' }}>Nawab Khan</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 20 }}>Local SEO for Newport businesses</div>
        <div style={{ fontSize: 34, marginTop: 28, color: '#BFDDE2' }}>Google Maps · Business Profile · AEO & GEO · Google Ads</div>
      </div>
    ),
    size,
  );
}
