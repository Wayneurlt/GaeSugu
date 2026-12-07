/** Story themes that used to have their own pages; they are now filters on /stories. */
const THEMES = "history-culture|animals-nature|travel|wellness|sustainability|diaspora";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site was cut down to a handful of pages; old addresses land on the page that replaced them.
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: false });
    return [
      to("/articles", "/stories"),
      to("/articles/:slug", "/stories/:slug"),
      to("/search", "/stories"),
      to("/archive", "/stories"),
      to("/artefacts", "/stories"),
      to("/videos", "/stories"),
      to(`/:theme(${THEMES})`, "/stories?theme=:theme"),
      to(`/:theme(${THEMES})/:topic`, "/stories?theme=:theme"),
      to("/photography/:topic((?!gallery$)[^/]+)", "/photography"),
      to("/founders", "/about#founders"),
      to("/contribute", "/contact?topic=work"),
      to("/newsletter", "/#newsletter"),
      to("/events", "/contact?topic=event"),
      to("/events/:topic", "/contact?topic=event"),
    ];
  },
};
export default nextConfig;
