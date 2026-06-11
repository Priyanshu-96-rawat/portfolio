/** @type {import('next').NextConfig} */
const nextConfig = {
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

