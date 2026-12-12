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

const description =
  "Olerai Schools Founded in 1984 is a group of schools that consists of two campuses in Ongata Rongai and Kiserian covering Kindergarten to Junior School Education (Playgroup – Grade 9). Plans are underway to expand to Senior School in both campuses School in both campuses for admission of Grade 10 in January 2026.";
const keywords =
  "olerai schools, olerai rongai, olerai kiserian, olerai kindergarten, olerai upper primary, olerai lower primary, olerai junior school, olerai boarding, olerai education kenya, olerai kenya, olerai staff, olerai campuses, olerai joliday nursery";
const shareImage = "/assets/img/logo/olerai official logo_meta.png";

// Shared <head> tags. Each page only sets its own `title`, e.g. "About Us" -> "About Us - Olerai Schools".
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: "%s - Olerai Schools", default: "Olerai Schools" },
  description,
  keywords,
  robots: { index: true, follow: true },
  icons: { icon: "/assets/img/logo/olerai official logo.png" },
  openGraph: { type: "website", url: SITE_URL, title: "Olerai Schools", description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: "Olerai Schools", description, images: [shareImage] },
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
