import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const defaultProject = "1";
    return [
      { source: "/canvas", destination: `/projects/${defaultProject}/plans`, permanent: false },
      { source: "/columns", destination: `/projects/${defaultProject}/columns`, permanent: false },
      { source: "/bom", destination: `/projects/${defaultProject}/bom`, permanent: false },
      { source: "/configure", destination: `/projects/${defaultProject}/config`, permanent: false },
      { source: "/braces", destination: `/projects/${defaultProject}/braces`, permanent: false },
    ];
  },
};

export default nextConfig;
