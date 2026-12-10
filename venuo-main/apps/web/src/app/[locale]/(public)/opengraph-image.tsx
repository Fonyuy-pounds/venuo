import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function HomeOpenGraphImage() {
  // Fetch brand fonts for a premium, consistent look
  const [jakartaRegular, jakartaBold, bricolageBold] = await Promise.all([
    fetch(new URL('https://fonts.gstatic.com/s/plusjakartasans/v13/LDIxapCSOBg7S-QT7p4GM-HhkULHPVMhwQFJCr1T.woff2')).then((res) => res.arrayBuffer()),
    fetch(new URL('https://fonts.gstatic.com/s/plusjakartasans/v13/LDIxapCSOBg7S-QT7p4GM-HhkULHPVMhwQFJCg.woff2')).then((res) => res.arrayBuffer()),
    fetch(new URL('https://fonts.gstatic.com/s/bricolagegrotesque/v1/pxiAZBhjZQIdd8jkmnfxJL4eIG8.woff2')).then((res) => res.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#17203F', // Ndop Indigo
          color: '#F7F1E5', // Raffia Ivory
          padding: '64px',
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        }}
      >
        {/* Top Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#E8A93A', fontFamily: '"Bricolage Grotesque", sans-serif', letterSpacing: '-0.02em' }}>
            VENUO
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: '#AEB4CC' }}>
            Prototype
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, fontFamily: '"Bricolage Grotesque", sans-serif', letterSpacing: '-0.02em' }}>
            Africa, Come Alive.
          </div>
          <div style={{ fontSize: 32, color: '#DDD3BE', maxWidth: 800, lineHeight: 1.4 }}>
            Discover live concerts, cultural festivals, and exclusive experiences in Bamenda and beyond.
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32, borderTop: '1px solid #2E3A66', paddingTop: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#C8452D' }} />
            <span style={{ fontSize: 24, fontWeight: 600, color: '#F7F1E5' }}>Mobile Money & QR Tickets</span>
          </div>
          <div style={{ fontSize: 24, color: '#AEB4CC' }}>
            XAF / FCFA · EN & FR
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Plus Jakarta Sans',
          data: jakartaRegular,
          style: 'normal',
          weight: 400,
        },
        {
          name: 'Plus Jakarta Sans',
          data: jakartaBold,
          style: 'normal',
          weight: 700,
        },
        {
          name: 'Bricolage Grotesque',
          data: bricolageBold,
          style: 'normal',
          weight: 700,
        },
      ],
    }
  );
}