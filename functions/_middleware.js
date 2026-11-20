// Send the raw *.pages.dev address to the branded domain so search traffic,
// analytics and Whop tracking all land in one place. The custom domain is
// left alone. /.well-known/ stays reachable on pages.dev so Apple Pay
// domain verification for that host keeps working.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    url.hostname.endsWith(".pages.dev") &&
    !url.pathname.startsWith("/.well-known/")
  ) {
    url.hostname = "castlock.thoughtfold.app";
    url.protocol = "https";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
