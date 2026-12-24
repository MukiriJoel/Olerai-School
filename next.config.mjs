/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain static HTML in ./out so the site can keep being hosted on cPanel via FTP.
  output: "export",
  // Emit each page as <route>/index.html instead of <route>.html. The export also writes a
  // <route>/ folder of RSC payloads, so without this LiteSpeed/Apache resolves /admissions/
  // to that folder (no index.html inside) and shows a directory listing.
  trailingSlash: true,
  // Next's image optimizer needs a server; static hosting serves images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
