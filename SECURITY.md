# Portfolio security and artwork protection

## Configured in this repository

- Browser-history routes with a dedicated not-found page and Vercel SPA rewrite.
- Sitemap for the four public pages.
- Robots directives asking known AI training and bulk-ingestion crawlers not to access the site or artwork.
- llms.txt stating the artist's content and AI-training preferences.
- Baseline security headers and asset response headers.

## Important limitations

A browser must receive an image to display it. A visitor can still save a displayed image, take a screenshot, inspect network requests, or use another tool to capture it. Context-menu blocking and DevTools detection are bypassable and are not security boundaries. Do not upload source files or high-resolution masters that you are unwilling to make public. Use appropriately sized, watermarked display exports for sensitive work and retain originals offline.

Robots.txt, llms.txt, and X-Robots-Tag are signals for compliant crawlers, not authentication or DRM. Malicious scrapers may ignore them.

## Vercel rate limiting — dashboard configuration required

This static Vite site has no server-side API of its own. A React-side timer or in-memory middleware would not provide reliable distributed rate limiting. Configure actual limits in the Vercel project:

1. Open Vercel project **kenzeirekt** → **Firewall**.
2. Add a rate-limit rule for repeated requests from a single IP. Start conservatively (for example, 60 requests per minute), then monitor false positives before tightening it.
3. Add a stricter rule for the contact form endpoint if the form is later moved to a serverless function or API route. The current form provider endpoint is external, so Vercel cannot rate-limit submissions handled by that provider.
4. Enable managed challenge / bot protection if available on the plan, and review firewall events after deployment.

Vercel Firewall features and quotas vary by plan. Do not assume a dashboard rule exists until it is saved and enabled.

## Deployment verification

After the PR is merged and Vercel deploys it, verify:

- /robots.txt, /sitemap.xml, and /llms.txt return HTTP 200.
- /works, /profile, and /contact load directly and on refresh.
- An unknown path renders the custom 404 page.
- Response headers include the configured security headers.
- Browser console and Vercel deployment logs contain no CSP or routing errors.

Review Content-Security-Policy if a third-party form, analytics provider, or embedded service is added later.
