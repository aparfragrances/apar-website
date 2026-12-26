// www.aparfragrances.com is served directly (no redirect). Browsers that visited the old
// IndiaMART site remember its permanent redirect aparfragrances.com -> www, so redirecting
// www back would loop for them. Every page carries a canonical tag pointing at
// https://aparfragrances.com/, which keeps one address for Google.
export async function onRequest(ctx) {
  return ctx.next();
}
