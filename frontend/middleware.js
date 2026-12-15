/**
 * Vercel Edge Middleware — real 404 status for unknown paths.
 *
 * The site is a client-side SPA: every path is rewritten to index.html, so an
 * unknown URL used to answer 200 and search engines indexed junk pages. Here
 * the known app routes continue normally, and anything else is answered with
 * the same SPA shell (so the in-app NotFound page still renders) but with
 * status 404 and a noindex header.
 *
 * NOTE: when a route is added to src/App.tsx, add its pattern to APP_ROUTES
 * below, or it will answer 404.
 */

// Every path src/App.tsx can render. Keep in sync with its <Route> list.
const APP_ROUTES = [
  /^\/$/,
  /^\/pricing$/,
  /^\/login$/,
  /^\/signup$/,
  /^\/terms$/,
  /^\/privacy$/,
  /^\/refund$/,
  /^\/onboarding$/,
  /^\/dashboard$/,
  /^\/crm$/,
  /^\/memory$/,
  /^\/goals\/[^/]+$/,
  /^\/missions$/,
  /^\/missions\/[^/]+$/,
  /^\/agents$/,
  /^\/agents\/new$/,
  /^\/agents\/[^/]+\/chat$/,
  /^\/cto$/,
  /^\/control$/,
  /^\/approvals$/,
  /^\/knowledge$/,
  /^\/workflows$/,
  /^\/workflows\/[^/]+\/runs$/,
  /^\/workflows\/[^/]+\/runs\/[^/]+$/,
  /^\/connections$/,
  /^\/settings$/,
  /^\/settings\/connections\/callback$/,
  /^\/account$/,
  /^\/secure-admin-panel$/,
];

export const config = {
  // Skip static files, Vercel's own endpoints (analytics, speed insights) and the
  // API surface; only page navigations reach this middleware.
  matcher: [
    '/((?!api/|assets/|images/|_vercel/|favicon\\.svg|icons\\.svg|og-image\\.png|og-image\\.jpg|robots\\.txt|sitemap\\.xml).*)',
  ],
};

export default async function middleware(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;

  const { pathname } = new URL(request.url);
  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (APP_ROUTES.some((route) => route.test(normalised))) return; // continue to the rewrite

  let html;
  try {
    const shell = await fetch(new URL('/index.html', request.url));
    html = await shell.text();
  } catch {
    // Never turn a missing shell into a 500: let the normal rewrite handle it.
    return;
  }

  return new Response(request.method === 'HEAD' ? null : html, {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}
