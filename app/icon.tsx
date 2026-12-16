import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#103F2E',
          borderRadius: 7,
          borderBottom: '3px solid #09261B',
        }}
      >
        <span
          style={{
            color: '#F4C44E',
            fontSize: 22,
            fontWeight: 800,
            lineHeight: 1,
            marginTop: -1,
            fontFamily: 'Georgia, serif',
          }}
        >
          7
        </span>
      </div>
    ),
    { ...size }
  );
}
