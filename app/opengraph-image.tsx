import { ImageResponse } from 'next/og';
import { getNowPlaying } from '@/lib/spotify';

export const dynamic = 'force-dynamic'; // fetch live, never a stale track
export const alt = 'Precious Adedokun';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const links = ['About Me', 'Experience', 'Few of My Works', 'Bucket Lists', 'Uses', "My .xyz's"];
const connect = ['GitHub', 'YouTube', 'Proforms'];

/** Share image drawn from code: the main page's paper sheet, with the track playing right now. */
export default async function OpengraphImage() {
  let track: Awaited<ReturnType<typeof getNowPlaying>>['track'] = null;
  let isPlaying = false;
  try {
    const now = await getNowPlaying();
    track = now.track;
    isPlaying = now.isPlaying;
  } catch {
    // Show the sheet without a track.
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
          background: '#e9e1cf',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 1040,
            height: 560,
            padding: '44px 64px',
            background: '#f7f1e1',
            color: ink,
            boxShadow: '0 12px 30px rgba(60,40,10,0.35)',
            border: '1px solid rgba(90,70,40,0.25)',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, color: '#1d1a12' }}>Precious Adedokun</div>

          <div style={{ display: 'flex', marginTop: 34, fontSize: 24, fontWeight: 700, color: '#1d1a12' }}>Now Listening</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 14 }}>
            {track?.albumArt ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={track.albumArt} width={108} height={108} style={{ borderRadius: 8 }} />
            ) : (
              <div style={{ display: 'flex', width: 108, height: 108, borderRadius: 8, background: '#ddd3bd' }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 20, color: '#5a5242' }}>
                {isPlaying ? 'Right now I am listening to' : track ? 'Last I listened to' : "I'm not listening to anything right now."}
              </div>
              {track && (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 4 }}>
                  <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, color: '#1d1a12' }}>{track.title}</div>
                  <div style={{ display: 'flex', fontSize: 24, color: '#3b3424' }}>{track.artist}</div>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 70, marginTop: 30 }}>
            <div style={{ display: 'flex', flexDirection: 'column', width: 520 }}>
              <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: '#1d1a12' }}>Explore</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 36, marginTop: 4 }}>
                {links.map((l) => (
                  <div key={l} style={{ display: 'flex', width: 240, fontSize: 22, color: blue, marginTop: 4 }}>{l}</div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: '#1d1a12' }}>Connect</div>
              {connect.map((l) => (
                <div key={l} style={{ display: 'flex', fontSize: 22, color: blue, marginTop: 4 }}>{l}</div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', marginTop: 'auto', fontSize: 20, color: '#5a5242' }}>apcodesphere.xyz</div>
        </div>
      </div>
    ),
    size,
  );
}
