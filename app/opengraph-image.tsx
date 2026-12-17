import { ImageResponse } from 'next/og';

export const alt = 'Nawab Khan, SEO Specialist for Newport, Wales';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg,#07122A 40%,#16327A)', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 76, height: 76, borderRadius: 18, background: '#16327A', border: '2px solid #2343D6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: '#FFB82E' }} />
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, marginLeft: 22 }}>Nawab Khan</div>
        </div>
        <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1.05, marginTop: 44 }}>SEO for Newport businesses</div>
        <div style={{ fontSize: 34, marginTop: 28, color: '#FFB82E' }}>Google Maps · Business Profile · AI search · Google Ads</div>
      </div>
    ),
    size,
  );
}
