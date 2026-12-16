import { ImageResponse } from 'next/og';

export const alt = '7LittleWord — 7 Little Words Answers, Clues & Puzzle Help';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const TILES = [
  { text: '7', amber: true },
  { text: 'LIT', amber: false },
  { text: 'TLE', amber: false },
  { text: 'WO', amber: false },
  { text: 'RD', amber: false },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#103F2E',
          padding: '64px 72px',
          borderBottom: '18px solid #F4C44E',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: '#F4C44E',
                color: '#103F2E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 30,
                fontWeight: 800,
                fontFamily: 'Georgia, serif',
              }}
            >
              7
            </div>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#FFFDF7',
              }}
            >
              7LittleWord.com
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#CFE6DA',
              letterSpacing: '0.04em',
            }}
          >
            Independent Puzzle Reference
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', gap: 14 }}>
            {TILES.map((tile) => (
              <div
                key={tile.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '14px 24px',
                  borderRadius: 14,
                  background: tile.amber ? '#F4C44E' : '#FFFDF7',
                  color: '#14201A',
                  borderBottom: tile.amber
                    ? '6px solid #C89621'
                    : '6px solid #D4CEBC',
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  fontFamily: 'monospace',
                }}
              >
                {tile.text}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#FFFDF7',
              maxWidth: 960,
              fontFamily: 'Georgia, serif',
            }}
          >
            Clue Answers, Letter Tiles &amp; Solving Guides
          </div>

          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: '#CFE6DA',
              maxWidth: 880,
            }}
          >
            Search verified definitions, tile breakdowns, alternate answers, and
            editorial puzzle archives.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            fontSize: 19,
            color: '#F4C44E',
            fontWeight: 600,
          }}
        >
          <span>Clue Finder</span>
          <span style={{ color: '#6DA189' }}>•</span>
          <span>Daily Archive</span>
          <span style={{ color: '#6DA189' }}>•</span>
          <span>Word Helper</span>
          <span style={{ color: '#6DA189' }}>•</span>
          <span>Solving Guides</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
