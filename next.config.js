const withNextIntl = require('next-intl/plugin')('./src/i18n/request.ts');

const isDev = process.env.NODE_ENV === 'development';

const apiOrigin = (() => {
  try {
    const raw = process.env.NEXT_PUBLIC_API_BASE_URL;
    return raw ? new URL(raw).origin : '';
  } catch {
    return '';
  }
})();

const connectSrc = [
  "'self'",
  apiOrigin,
  isDev ? 'http://localhost:3001 ws://localhost:3000' : '',
]
  .filter(Boolean)
  .join(' ');

const imgSrc = ["'self'", 'data:', 'blob:', apiOrigin].filter(Boolean).join(' ');

const cspHeader = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src ${imgSrc}`,
  "font-src 'self' data:",
  `connect-src ${connectSrc}`,
  'frame-src https://www.google.com https://maps.google.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: apiOrigin
      ? [
          {
            protocol: new URL(apiOrigin).protocol.replace(':', ''),
            hostname: new URL(apiOrigin).hostname,
          },
        ]
      : [],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: cspHeader },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
