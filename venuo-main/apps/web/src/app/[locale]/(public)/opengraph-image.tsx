import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function HomeOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#17203F',
          color: '#F7F1E5',
          padding: '64px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#E8A93A' }}>
          VENUO · Prototype
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            Live Music &amp; Cultural Events
          </div>
          <div style={{ fontSize: 28, color: '#DDD3BE' }}>
            Bamenda (Launch City) · Mobile Money &amp; QR Tickets
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 22, color: '#E8A93A' }}>
          XAF / FCFA · EN &amp; FR
        </div>
      </div>
    ),
    { ...size },
  );
}
