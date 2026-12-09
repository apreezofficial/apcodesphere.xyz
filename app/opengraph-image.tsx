import { ImageResponse } from 'next/og';
import { getNowPlaying } from '@/lib/spotify';

export const dynamic = 'force-dynamic'; // fetch live, never a stale track
export const alt = 'Precious Adedokun, portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Share image: a paper sheet with the track I'm listening to right now. */
export default async function OpengraphImage() {
  let track: Awaited<ReturnType<typeof getNowPlaying>>['track'] = null;
  let isPlaying = false;
  try {
    const now = await getNowPlaying();
    track = now.track;
    isPlaying = now.isPlaying;
  } catch {
    // Fall back to the plain card below.
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#e9e1cf',
          padding: 48,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            padding: '56px 64px 56px 88px',
            background: '#f7f1e1',
            color: '#2a2418',
            border: '1px solid rgba(90,70,40,0.25)',
            boxShadow: '0 12px 30px rgba(60,40,10,0.35)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 70, fontWeight: 700, color: '#1d1a12' }}>Precious Adedokun</div>
              <div style={{ display: 'flex', marginTop: 10, fontSize: 30, color: '#5a5242' }}>
                Software engineer · I love building softwares
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            {track?.albumArt ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={track.albumArt} width={220} height={220} style={{ borderRadius: 6, border: '1px solid #2a2418' }} />
            ) : (
              <div style={{ display: 'flex', width: 220, height: 220, background: '#ddd3bd', border: '1px solid #2a2418' }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', fontSize: 28, color: '#5a5242' }}>
                {isPlaying ? 'Listening to right now' : track ? 'Last listened to' : 'Not listening to anything'}
              </div>
              {track && (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 6 }}>
                  <div style={{ display: 'flex', fontSize: 52, fontWeight: 700, color: '#1d1a12' }}>{track.title}</div>
                  <div style={{ display: 'flex', marginTop: 6, fontSize: 34, color: '#3b3424' }}>{track.artist}</div>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', fontSize: 26, color: '#1f4fa3' }}>apcodesphere.xyz</div>
        </div>
      </div>
    ),
    size,
  );
}
