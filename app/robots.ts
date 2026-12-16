import type { MetadataRoute } from 'next';
import { SITE_DOMAIN } from '@/lib/seo';

/** Paths we never want indexed (tools + APIs). */
const DISALLOW = ['/api/', '/puzzle-builder/', '/clue-finder?*'];

/**
 * Explicit allow-list for major search engines and AI / LLM crawlers.
 * Default `*` already allows everyone; named rules make intent clear to bots
 * that look for their own User-agent block.
 */
const CRAWLERS = [
  // Search engines
  'Googlebot',
  'Googlebot-Image',
  'Googlebot-News',
  'Googlebot-Video',
  'Bingbot',
  'Slurp',
  'DuckDuckBot',
  'Baiduspider',
  'YandexBot',
  'YandexImages',
  'SeznamBot',
  'Applebot',
  'Sogou',
  'Exabot',
  'facebot',
  'facebookexternalhit',
  'Twitterbot',
  'LinkedInBot',
  'Pinterest',
  'Redditbot',
  // AI / LLM / training / answer-engine crawlers
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-Web',
  'Google-Extended',
  'Google-CloudVertexBot',
  'PerplexityBot',
  'Amazonbot',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
  'cohere-ai',
  'Diffbot',
  'FacebookBot',
  'meta-externalagent',
  'YouBot',
  'AI2Bot',
  'iaskspider',
  'ImagesiftBot',
  'omgili',
  'omgilibot',
  'PetalBot',
  'Timpibot',
  'Webzio-Extended',
] as const;

type RobotRule = {
  userAgent: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
};

function allowRule(userAgent: string): RobotRule {
  return {
    userAgent,
    allow: '/',
    disallow: DISALLOW,
  };
}

export default function robots(): MetadataRoute.Robots {
  const rules: RobotRule[] = [
    allowRule('*'),
    ...CRAWLERS.map((bot) => allowRule(bot)),
  ];

  return {
    rules,
    sitemap: `${SITE_DOMAIN}/sitemap.xml`,
    host: SITE_DOMAIN.replace(/^https?:\/\//, ''),
  };
}
