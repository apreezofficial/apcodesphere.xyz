import { ImageResponse } from 'next/og';
import { getNowPlaying } from '@/lib/spotify';

export const dynamic = 'force-dynamic'; // fetch live, never a stale track
export const alt = 'Precious Adedokun';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const links = ['About Me', 'Experience', 'Few of My Works', 'Bucket Lists', 'Uses', "My .xyz's"];
const connect = ['GitHub', 'YouTube', 'Proforms'];

/** Share image drawn from code, mirroring the main page: sticky note, live player card, and the links. */
export default async function OpengraphImage() {
  let track: Awaited<ReturnType<typeof getNowPlaying>>['track'] = null;
  let isPlaying = false;
  try {
    const now = await getNowPlaying();
    track = now.track;
    isPlaying = now.isPlaying;
  } catch {
    // Fall back to the sheet without a track.
  }

  const ink = '#2a2418';
  const blue = '#1f4fa3';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#e6dcc6',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            width: 1080,
            height: 560,
            padding: '40px 56px',
            background: '#f7f1e1',
            color: ink,
            boxShadow: '0 12px 30px rgba(60,40,10,0.35)',
            border: '1px solid rgba(90,70,40,0.25)',
            overflow: 'hidden',
          }}
        >
          {/* Sticky note, centred at the top, as on the page */}
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                padding: '10px 18px',
                background: '#fffdf5',
                border: '1.5px solid #2a2418',
                borderRadius: 6,
                fontSize: 22,
                color: ink,
              }}
            >
              This site can be messy as sh*t, and you still visit.
            </div>
          </div>

          <div style={{ display: 'flex', marginTop: 56, fontSize: 52, fontWeight: 700, color: '#1d1a12' }}>Precious Adedokun</div>

          <div style={{ display: 'flex', marginTop: 16, fontSize: 22, fontWeight: 700, color: '#1d1a12' }}>Now Listening</div>
          <div style={{ display: 'flex', fontSize: 18, color: '#5a5242', marginTop: 4 }}>
            {isPlaying ? 'Right now I am listening to' : track ? 'Last I listened to' : "I'm not listening to anything right now."}
          </div>

          <div style={{ display: 'flex', marginTop: 12, gap: 44 }}>
            {/* Player card, like the Spotify embed on the page */}
            <div style={{ display: 'flex', flexDirection: 'column', width: 470 }}>
              {track ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    padding: 18,
                    borderRadius: 12,
                    background: '#9b2318',
                    color: '#ffffff',
                  }}
                >
                  {track.albumArt ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={track.albumArt} width={120} height={120} style={{ borderRadius: 6 }} />
                  ) : (
                    <div style={{ display: 'flex', width: 120, height: 120, borderRadius: 6, background: '#5a1410' }} />
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', fontSize: 28, fontWeight: 700 }}>{track.title}</div>
                    <div style={{ display: 'flex', fontSize: 22, color: '#f3d3cf', marginTop: 6 }}>{track.artist}</div>
                    {isPlaying && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, color: '#7ef0a7', marginTop: 14 }}><div style={{ display: 'flex', width: 10, height: 10, borderRadius: 5, background: '#7ef0a7' }} />Live on Spotify</div>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', fontSize: 22, color: '#5a5242' }}>Nothing playing right now.</div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', width: 220 }}>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color: '#1d1a12' }}>Explore</div>
              {links.map((l) => (
                <div key={l} style={{ display: 'flex', fontSize: 20, color: blue, marginTop: 6 }}>{l}</div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 700, color: '#1d1a12' }}>Connect</div>
              {connect.map((l) => (
                <div key={l} style={{ display: 'flex', fontSize: 20, color: blue, marginTop: 6 }}>{l}</div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', marginTop: 'auto', fontSize: 18, color: '#5a5242' }}>apcodesphere.xyz</div>
        </div>
      </div>
    ),
    size,
  );
}
