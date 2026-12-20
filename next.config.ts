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
      {
        source: '/quizzes',
        destination: '/7-questions-quizzes',
        permanent: true,
      },
      {
        source: '/quizzes/',
        destination: '/7-questions-quizzes/',
        permanent: true,
      },
      {
        source: '/7-quistions-quizzes',
        destination: '/7-questions-quizzes',
        permanent: true,
      },
      {
        source: '/7-quistions-quizzes/',
        destination: '/7-questions-quizzes/',
        permanent: true,
      },
      {
        source: '/math-quzez',
        destination: '/math-quizzes/',
        permanent: true,
      },
      {
        source: '/math-quzez/',
        destination: '/math-quizzes/',
        permanent: true,
      },
      // Same-topic Trends quiz keywords share one play page
      {
        source: '/quizzes/fourth-wing-dragon-quiz',
        destination: '/quizzes/threshing-day-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/fourth-wing-dragon-quiz/',
        destination: '/quizzes/threshing-day-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/threshing-day',
        destination: '/quizzes/threshing-day-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/threshing-day/',
        destination: '/quizzes/threshing-day-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/7-deadly-sins-test',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/7-deadly-sins-test/',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/idrlabs-7-deadly-sins-test',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/idrlabs-7-deadly-sins-test/',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-district-quiz',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-district-quiz/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/district-quiz-hunger-games',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/district-quiz-hunger-games/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/district-7-hunger-games',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/district-7-hunger-games/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/district-5',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/district-5/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/district-9',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/district-9/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/district-13',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/district-13/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-district-quiz-7-questions',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-district-quiz-7-questions/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/what-district-am-i-in-hunger-games-quiz',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/what-district-am-i-in-hunger-games-quiz/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/what-hunger-games-district-am-i',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/what-hunger-games-district-am-i/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/district-quiz-hunger-games',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/district-quiz-hunger-games/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/district-7-hunger-games',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/district-7-hunger-games/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/district-5',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/district-5/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/district-9',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/district-9/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/district-13',
        destination: '/hunger-games-district-quiz',
        permanent: true,
      },
      {
        source: '/district-13/',
        destination: '/hunger-games-district-quiz/',
        permanent: true,
      },
      {
        source: '/quizzes/marvel-phase-7',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/marvel-phase-7/',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/mcu-phase-7',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/mcu-phase-7/',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/threshing-day-quiz',
        destination: '/quizzes/threshing-day-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/threshing-day-quiz/',
        destination: '/quizzes/threshing-day-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/google-birthday-quiz',
        destination: '/quizzes/google-birthday-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/google-birthday-quiz/',
        destination: '/quizzes/google-birthday-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/7-deadly-sins-quiz',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/7-deadly-sins-quiz/',
        destination: '/quizzes/7-deadly-sins-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-quiz',
        destination: '/quizzes/hunger-games-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/hunger-games-quiz/',
        destination: '/quizzes/hunger-games-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/mcu-phase-7-quiz',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/mcu-phase-7-quiz/',
        destination: '/quizzes/mcu-phase-7-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/pjo-cabin-quiz',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/pjo-cabin-quiz/',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/cabin-quiz',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/cabin-quiz/',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/percy-jackson-quiz',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/percy-jackson-quiz/',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/percy-jackson-cabin-quiz',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/percy-jackson-cabin-quiz/',
        destination: '/quizzes/percy-jackson-cabin-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/dere-quiz',
        destination: '/quizzes/dere-type-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/dere-quiz/',
        destination: '/quizzes/dere-type-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/dere-type-quiz',
        destination: '/quizzes/dere-type-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/dere-type-quiz/',
        destination: '/quizzes/dere-type-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/asia-map-quiz',
        destination: '/quizzes/asia-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/asia-map-quiz/',
        destination: '/quizzes/asia-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/africa-map-quiz',
        destination: '/quizzes/africa-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/africa-map-quiz/',
        destination: '/quizzes/africa-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/africa-countries-quiz',
        destination: '/quizzes/africa-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/africa-countries-quiz/',
        destination: '/quizzes/africa-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/europe-map-quiz',
        destination: '/quizzes/europe-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/europe-map-quiz/',
        destination: '/quizzes/europe-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/european-countries-quiz',
        destination: '/quizzes/europe-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/european-countries-quiz/',
        destination: '/quizzes/europe-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/south-america-map-quiz',
        destination: '/quizzes/south-america-map-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/south-america-map-quiz/',
        destination: '/quizzes/south-america-map-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/google-earth-day-quiz',
        destination: '/quizzes/google-earth-day-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/google-earth-day-quiz/',
        destination: '/quizzes/google-earth-day-quiz-7-questions/',
        permanent: true,
      },
      {
        source: '/quizzes/math-quiz',
        destination: '/quizzes/math-quiz-7-questions',
        permanent: true,
      },
      {
        source: '/quizzes/math-quiz/',
        destination: '/quizzes/math-quiz-7-questions/',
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
