import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Match sitemap + buildCanonical() trailing-slash URLs so Google gets 200, not 308.
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [
      {
        source: '/play/classroom',
        destination: '/play/classroom-word-puzzles',
        permanent: true,
      },
      {
        source: '/play/classroom/',
        destination: '/play/classroom-word-puzzles',
        permanent: true,
      },
      {
        source: '/play/vocabulary',
        destination: '/play/vocabulary-builder',
        permanent: true,
      },
      {
        source: '/play/vocabulary/',
        destination: '/play/vocabulary-builder',
        permanent: true,
      },
      {
        source: '/answers-today',
        destination: '/7-little-words-answers-today',
        permanent: true,
      },
      {
        source: '/answers-today/',
        destination: '/7-little-words-answers-today',
        permanent: true,
      },
      {
        source: '/guides',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/guides/',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/guides/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
      {
        source: '/guides/:slug/',
        destination: '/blog/:slug',
        permanent: true,
      },
    ];
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
