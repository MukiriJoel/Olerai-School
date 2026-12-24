import "aos/dist/aos.css";
import "lightbox2/dist/css/lightbox.min.css";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal, { ContactProvider } from "@/components/ContactModal";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import ClientScripts from "@/components/ClientScripts";
import { SITE_URL } from "@/lib/site";
import { pageMetadata, SITE_NAME } from "@/lib/metadata";

const keywords =
  "olerai schools, olerai rongai, olerai kiserian, olerai kindergarten, olerai upper primary, olerai lower primary, olerai junior school, olerai boarding, olerai education kenya, olerai kenya, olerai staff, olerai campuses, olerai joliday nursery";

// Shared <head> tags. Each page sets its own title, URL and share preview with pageMetadata() (lib/metadata.js).
export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: SITE_NAME, path: "/" }),
  keywords,
  robots: { index: true, follow: true },
  icons: { icon: "/assets/img/logo/olerai official logo.png" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Web Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:wght@500;600&family=Roboto&family=Raleway&family=Montserrat&display=swap" rel="stylesheet" />

        {/* Icon fonts */}
        <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.15.4/css/all.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css" />

        {/* Customized Bootstrap and the site's own stylesheet */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        <ContactProvider>
          <Navbar />
          <main>{children}</main>
          <ContactModal />
          <WhatsAppButton />
          <Footer />
          <BackToTop />
        </ContactProvider>
        <ClientScripts />
      </body>
    </html>
  );
}
