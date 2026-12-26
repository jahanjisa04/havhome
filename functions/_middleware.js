// Canonical host: apex -> www (301), preserving path and query.
// Cloudflare Pages _redirects cannot match by hostname, so this runs as middleware.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'havhome.com') {
    url.hostname = 'www.havhome.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
