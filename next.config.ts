import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/who", destination: "/about", permanent: true },
      { source: "/what", destination: "/services", permanent: true },
      { source: "/when", destination: "/approach", permanent: true },
      { source: "/where", destination: "/global-network", permanent: true },
      { source: "/why", destination: "/why-globoscience", permanent: true },
      { source: "/how", destination: "/approach", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/previous-contact", destination: "/contact", permanent: true },
      { source: "/testimonial", destination: "/why-globoscience", permanent: true },
      { source: "/sample-page", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
