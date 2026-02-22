/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 静态导出，用于 GitHub Pages
  images: { unoptimized: true }, // GitHub Pages 不支持 Next.js Image 优化
  trailingSlash: true, // GitHub Pages 需要
};

module.exports = nextConfig;
