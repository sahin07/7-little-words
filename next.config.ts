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
      // Trends keyword slug renames (old short → "{keyword}-7-little-words")
      {
        source: '/clues/excessively-harsh',
        destination: '/clues/excessively-harsh-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/excessively-harsh/',
        destination: '/clues/excessively-harsh-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/uproar',
        destination: '/clues/uproar-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/uproar/',
        destination: '/clues/uproar-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/stupefyingly',
        destination: '/clues/stupefyingly-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/stupefyingly/',
        destination: '/clues/stupefyingly-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/waterproof-covering',
        destination: '/clues/waterproof-covering-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/waterproof-covering/',
        destination: '/clues/waterproof-covering-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/fertilized-egg',
        destination: '/clues/fertilized-egg-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/fertilized-egg/',
        destination: '/clues/fertilized-egg-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/feldspar-mineral',
        destination: '/clues/feldspar-mineral-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/feldspar-mineral/',
        destination: '/clues/feldspar-mineral-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/fractions-of-100',
        destination: '/clues/fractions-of-100-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/fractions-of-100/',
        destination: '/clues/fractions-of-100-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/grant-leave',
        destination: '/clues/grant-leave-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/grant-leave/',
        destination: '/clues/grant-leave-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/cleave',
        destination: '/clues/cleave-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/cleave/',
        destination: '/clues/cleave-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/wikipedia-entry-criterion',
        destination: '/clues/wikipedia-entry-criterion-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/wikipedia-entry-criterion/',
        destination: '/clues/wikipedia-entry-criterion-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/neil-pearts-bailiwick',
        destination: '/clues/neil-pearts-bailiwick-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/neil-pearts-bailiwick/',
        destination: '/clues/neil-pearts-bailiwick-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/thoroughly-drenched',
        destination: '/clues/thoroughly-drenched-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/thoroughly-drenched/',
        destination: '/clues/thoroughly-drenched-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/take-off-the-stove-too-soon',
        destination: '/clues/take-off-the-stove-too-soon-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/take-off-the-stove-too-soon/',
        destination: '/clues/take-off-the-stove-too-soon-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/south-african-noisemaker',
        destination: '/clues/south-african-noisemaker-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/south-african-noisemaker/',
        destination: '/clues/south-african-noisemaker-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/percussion-caps',
        destination: '/clues/percussion-caps-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/percussion-caps/',
        destination: '/clues/percussion-caps-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/trattoria-appetizer',
        destination: '/clues/trattoria-appetizer-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/trattoria-appetizer/',
        destination: '/clues/trattoria-appetizer-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/trattoria',
        destination: '/clues/trattoria-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/trattoria/',
        destination: '/clues/trattoria-7-little-words/',
        permanent: true,
      },
      {
        source: '/clues/made-aware-of-with-to',
        destination: '/clues/made-aware-of-with-to-7-little-words',
        permanent: true,
      },
      {
        source: '/clues/made-aware-of-with-to/',
        destination: '/clues/made-aware-of-with-to-7-little-words/',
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
