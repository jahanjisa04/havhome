// Canonical host: apex -> www (301), preserving path and query.
// Cloudflare Pages _redirects cannot match by hostname, so this runs as middleware.
//
// Nested-URL rescue (2026-12-28): Bing ignored <base href="/"> and resolved
// relative internal links against the current page, discovering URLs like
// /guide/<a>/guide/<b>/ and /product/<a>/assets/... (969 HTTP errors in
// Bing Webmaster). The links themselves are now root-relative; this 301s
// any already-discovered nested URL to its canonical tail so those errors
// clear instead of staying 404. Legit routes never match: their head
// segment (guide/product/category/...) is always the first segment.
const NESTED_HEAD =
  /^\/(?:[^/]+\/)+?(guide|guides|product|products|category|categories|pet-home|about|author|contact|how|disclosure|privacy|terms|cookies|newsletter|saved|pinterest|assets|manifest\.webmanifest)(\/.*)?$/;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'havhome.com') {
    url.hostname = 'www.havhome.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  // /search/<query>/ is a real dynamic route; never rewrite inside it.
  if (!url.pathname.startsWith('/search/')) {
    const m = NESTED_HEAD.exec(url.pathname);
    if (m) {
      url.pathname = '/' + m[1] + (m[2] || '/');
      return Response.redirect(url.toString(), 301);
    }
  }
  return context.next();
}
