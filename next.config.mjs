/** @type {import('next').NextConfig} */
const nextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true }, basePath: process.env.NODE_ENV === 'production' ? '/sri-sai-kiran-envelope-makers' : '' };
export default nextConfig;
