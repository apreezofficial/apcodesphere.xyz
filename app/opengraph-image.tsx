import { ImageResponse } from 'next/og';
import { getNowPlaying } from '@/lib/spotify';

export const dynamic = 'force-dynamic'; // fetch live, never a stale track
export const alt = 'Precious Adedokun';
// Portrait, to match the main page exactly.
export const size = { width: 1186, height: 1546 };
export const contentType = 'image/png';

const links = ['About Me', 'Experience', 'Few of My Works', 'Bucket Lists', 'Uses', "My .xyz's"];
const connect = ['GitHub', 'YouTube', 'Proforms'];
const LINE_GAP = 32;
const LINE_COUNT = 43;

/** Share image: the main page as a portrait sheet, with the track playing right now. */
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
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#e6dcc6',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Notebook sheet */}
        <div
          style={{
            position: 'absolute',
            top: 64,
            bottom: 64,
            left: 76,
            right: 76,
            display: 'flex',
            background: '#f7f1e1',
            boxShadow: '0 12px 30px rgba(60,40,10,0.3)',
          }}
        />
        {/* Ruled lines and red margin */}
        {Array.from({ length: LINE_COUNT }).map((_, i) => (
          <div
            key={`line-${i}`}
            style={{
              position: 'absolute',
              top: 96 + i * LINE_GAP,
              left: 82,
              right: 82,
              height: 2,
              background: 'rgba(90,120,170,0.25)',
            }}
          />
        ))}
        <div style={{ position: 'absolute', top: 64, bottom: 64, left: 124, width: 2, background: 'rgba(200,70,70,0.4)' }} />

        {/* Sticky note */}
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              transform: 'rotate(-1deg)',
              padding: '18px 26px',
              background: '#fffdf5',
              border: '2px solid #2a2418',
              borderRadius: 6,
              fontSize: 30,
              color: ink,
            }}
          >
            This site can be messy as sh*t, and you still visit.
          </div>
        </div>

        {/* Page content */}
        <div
          style={{
            position: 'absolute',
            top: 236,
            left: 164,
            right: 164,
            display: 'flex',
            flexDirection: 'column',
            color: ink,
          }}
        >
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, color: '#1d1a12' }}>Precious Adedokun</div>

          <div style={{ display: 'flex', marginTop: 44, fontSize: 36, fontWeight: 700, color: '#1d1a12' }}>Now Listening</div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 26, color: '#5a5242' }}>
            {isPlaying ? 'Right now I am listening to' : track ? 'Last I listened to' : "I'm not listening to anything right now."}
          </div>

          {track && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 30,
                marginTop: 22,
                padding: 26,
                borderRadius: 14,
                background: '#9b2318',
                color: '#ffffff',
              }}
            >
              {track.albumArt ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={track.albumArt} width={230} height={230} style={{ borderRadius: 8 }} />
              ) : (
                <div style={{ display: 'flex', width: 230, height: 230, borderRadius: 8, background: '#5a1410' }} />
              )}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', fontSize: 40, fontWeight: 700 }}>{track.title}</div>
                <div style={{ display: 'flex', fontSize: 28, color: '#f3d3cf', marginTop: 8 }}>{track.artist}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 26, fontSize: 22, color: '#7ef0a7' }}>
                  <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 6, background: '#7ef0a7' }} />
                  {isPlaying ? 'Live on Spotify' : 'Last played on Spotify'}
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', marginTop: 36, fontSize: 40, fontWeight: 700, color: '#1d1a12' }}>Explore</div>
          {links.map((l) => (
            <div key={l} style={{ display: 'flex', marginTop: 10, fontSize: 30, color: blue }}>{l}</div>
          ))}

          <div style={{ display: 'flex', marginTop: 36, fontSize: 40, fontWeight: 700, color: '#1d1a12' }}>Connect</div>
          {connect.map((l) => (
            <div key={l} style={{ display: 'flex', marginTop: 10, fontSize: 30, color: blue }}>{l}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
