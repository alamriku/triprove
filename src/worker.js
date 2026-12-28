// Runs only for the home page. Link previews (WhatsApp, Facebook) need full image addresses,
// so this fills in the address the page was opened on. Everything else is served as a static file.
const full = (origin) => ({
  element(tag) {
    tag.setAttribute('content', new URL(tag.getAttribute('content'), origin).href);
  },
});

export default {
  async fetch(request, env) {
    const page = await env.ASSETS.fetch(request);
    return new HTMLRewriter()
      .on('meta[property="og:url"], meta[property="og:image"]', full(new URL(request.url).origin))
      .transform(page);
  },
};
