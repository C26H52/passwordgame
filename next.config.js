/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    compiler: {
        removeConsole: process.env.NODE_ENV === "production"
    },
    images: {
        unoptimized: true
    },
    async headers() {
        return [{
            source: '/:path*',
            headers: [
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" }
            ]
        }];
    }
};

module.exports = nextConfig;
