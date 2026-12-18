import type { NextConfig } from "next";

const isLaScuola360 = process.env.NEXT_PUBLIC_BRAND === 'lascuola360'
const isSchoolr = process.env.NEXT_PUBLIC_BRAND === 'schoolr'

const nextConfig: NextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        // Blog articles are real .html files on Netlify. Redirects run before rewrites,
        // so preserve their extension only for the La Scuola360 blog.
        source: isLaScuola360 ? '/:path((?!blog/).*)\\.html' : '/:path*.html',
        destination: isLaScuola360 ? '/:path' : '/:path*',
        permanent: true,
      },
      // Voucher welfare (Epassi ecc.): la pagina di riscatto vive sulla piattaforma, ma il
      // link in circolazione punta al dominio del sito. Vale anche per schoolr: i redirect
      // girano prima di proxy.ts, che altrimenti manderebbe il path alla home.
      ...(isLaScuola360 || isSchoolr ? [
        {
          source: '/voucher-coupon',
          destination: 'https://app.lascuola360.it/voucher-coupon',
          permanent: false,
        },
      ] : []),
    ]
  },
  async rewrites() {
    return [
      ...(isLaScuola360 ? [
        { source: '/blog', destination: 'https://lascuola360-blog.netlify.app/blog/' },
        { source: '/blog/:path*', destination: 'https://lascuola360-blog.netlify.app/blog/:path*' },
      ] : []),
      {
        source: '/q/:codice',
        destination: 'https://kit-clienti-lascuola360.netlify.app/q/:codice',
      },
    ]
  },
};

export default nextConfig;
