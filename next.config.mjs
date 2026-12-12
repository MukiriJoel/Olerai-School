/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain static HTML in ./out so the site can keep being hosted on cPanel via FTP.
  output: "export",
  // Next's image optimizer needs a server; static hosting serves images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
