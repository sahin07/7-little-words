import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#103F2E',
          borderRadius: 36,
          borderBottom: '12px solid #09261B',
        }}
      >
        <span
          style={{
            color: '#F4C44E',
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
          }}
        >
          7
        </span>
        <div
          style={{
            display: 'flex',
            gap: 6,
            marginTop: 8,
          }}
        >
          <div style={{ width: 14, height: 6, borderRadius: 3, background: '#FFFDF7' }} />
          <div style={{ width: 22, height: 6, borderRadius: 3, background: '#F4C44E' }} />
          <div style={{ width: 14, height: 6, borderRadius: 3, background: '#FFFDF7' }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
