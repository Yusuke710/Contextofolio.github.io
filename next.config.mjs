import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages
  output: 'export',

  // Base path for GitHub Pages (repo name)
  basePath: '/Contextofolio.github.io',

  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // MDX support
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
