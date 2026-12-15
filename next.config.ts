import type { NextConfig } from "next";

// 只有在 CI 里设置 STATIC_EXPORT=1 时才做静态导出。
// 本地 npm run dev / npm run build 仍然是普通 Next.js 项目，API 路由照常可用。
const isStaticExport = process.env.STATIC_EXPORT === '1';

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: 'export' as const } : {}),

  // GitHub Pages 用目录形式访问 /posts/xxx/，开启尾斜杠避免 404
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
