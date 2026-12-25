# havhome.com

Static website for Havhome. Deploy via Cloudflare Pages from this repository.
Root directory: / — upload the WHOLE folder (all route folders + assets/ +
_redirects + _headers + sitemap.xml + robots.txt), not just index.html.

Every route is a real prerendered file (guide/<slug>/index.html,
product/<slug>/index.html, category/<slug>/index.html, pet-home/, …) with
static title/meta/canonical/OG/JSON-LD and full rendered content, so
Google, Bing and AI crawlers can read each page without running JS.
Shared code lives in assets/app.css and assets/app.js (content-hashed ?v=).

`_redirects` only handles dynamic /search/<query>/ results and alias 301s.
Unknown URLs serve 404.html with a real 404 status.

Do not hand-edit the generated route pages. Edit
~/workspace/havhome-build/source.html and re-run
`node prerender.js` in ~/workspace/havhome-build (see its README).
