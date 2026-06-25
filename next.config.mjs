/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 768, 1024, 1280, 1536],
    imageSizes: [48, 70, 180, 280, 320, 500],
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/skills', destination: '/#skills', permanent: true },
      { source: '/projects', destination: '/#projects', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      { source: '/resume', destination: '/#resume', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/certifications', destination: '/#certifications', permanent: true },
    ];
  }
};

export default nextConfig;

