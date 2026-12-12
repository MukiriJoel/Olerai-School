# Olerai Schools website

The site is built with [Next.js](https://nextjs.org) and exported as static HTML, so it can be hosted on cPanel like before.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000, reloads on every save
npm run build    # writes the finished site to out/
npm start        # previews out/ the way the live server will serve it
```

## Where things live

| To change… | Edit |
| --- | --- |
| Menu links, footer phone numbers, social links, email | `lib/site.js` |
| Top bar and navbar layout | `components/Navbar.jsx` |
| Footer layout | `components/Footer.jsx` |
| The blue page-title banner | `components/PageHeader.jsx` |
| Home-page pop-up poster | `components/AdvertModal.jsx` (`POSTER`) |
| `<head>` tags shared by every page (SEO, fonts, CSS) | `app/layout.jsx` |
| A page's content | `app/<page>/page.jsx` (the home page is `app/page.jsx`) |
| Images, PDFs, CSS, PHP | `public/assets/` (served at `/assets/...`) |

Every page is wrapped by `app/layout.jsx`, which adds the navbar, footer, contact modal, WhatsApp button and back-to-top button. A page only contains its own content.

### Adding a page

Create `app/<name>/page.jsx`:

```jsx
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "News" }; // tab shows "News - Olerai Schools"

export default function NewsPage() {
  return (
    <>
      <PageHeader title="News" />
      {/* page content */}
    </>
  );
}
```

It is served at `/<name>`. Add it to `NAV_LINKS` in `lib/site.js` to show it in the menu.

## Deploying

Pushing to `master` runs `.github/workflows/actions.yml`, which builds the site and uploads `out/` (plus Composer's `vendor/` for the PHP mailer) over FTP.
