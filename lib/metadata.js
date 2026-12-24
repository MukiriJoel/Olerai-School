// Shared <head> metadata. Next.js merges metadata shallowly: a page that sets only `title`
// would inherit the layout's whole `openGraph`/`twitter` blocks, so every shared link
// would show the homepage's title and URL. pageMetadata() builds them per page instead.

export const SITE_NAME = "Olerai Schools";

export const DEFAULT_DESCRIPTION =
  "Olerai Schools, founded in 1984, is a group of schools with campuses in Ongata Rongai and Kiserian covering Kindergarten to Junior School Education (Playgroup – Grade 9). Plans are underway to expand to Senior School in both campuses for admission of Grade 10 in January 2026.";

export const SHARE_IMAGE = "/assets/img/logo/olerai official logo_meta.png";

/**
 * @param {object} opts
 * @param {string} opts.title       Page name, e.g. "Admissions" -> "Admissions - Olerai Schools".
 * @param {string} opts.path        Route with trailing slash (the site uses trailingSlash: true), e.g. "/admissions/".
 * @param {string} [opts.description]
 */
export function pageMetadata({ title, path, description = DEFAULT_DESCRIPTION }) {
  const fullTitle = path === "/" ? title : `${title} - ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_KE",
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SHARE_IMAGE] },
  };
}
