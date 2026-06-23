import { ImageResponse } from 'next/og';
import { site } from '@/config/site';

export const runtime = 'edge';
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background:
            'linear-gradient(135deg, #0d1b3e 0%, #1f3bd6 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #3b6cf6, #1f3bd6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
            }}
          >
            🎓
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>{site.name}</div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: -2,
          }}
        >
          Academic Research &amp; Writing Support
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: '#bfd5fe', maxWidth: 880 }}>
          Expert guidance, proofreading, editing &amp; referencing the right way.
        </div>
        <div
          style={{
            marginTop: 48,
            display: 'flex',
            gap: 16,
            fontSize: 24,
            color: '#dbe7fe',
          }}
        >
          <span style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 22px', borderRadius: 999 }}>
            Confidential
          </span>
          <span style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 22px', borderRadius: 999 }}>
            24/7 Support
          </span>
          <span style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 22px', borderRadius: 999 }}>
            Integrity-Led
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
