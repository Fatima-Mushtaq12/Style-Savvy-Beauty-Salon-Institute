/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Images are served locally from /public/images.
    // Add remote patterns here only if you later point the data file at a CDN.
    formats: ["image/avif", "image/webp"],
    // Note: the shipped .svg placeholders are served unoptimized via the
    // SmartImage wrapper; real raster photos you add are optimized normally.
  },
};

export default nextConfig;
