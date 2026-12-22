import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pages, metadata, origin } from "./src/data/seo.js";

// Serve route-specific metadata even to crawlers that don't run JavaScript.
function renderHead(html, path) {
  const { title, description, canonical, robots, schema, image } = metadata(path);
  return html
    .replace(/(<meta (?:name|property)="(?:og:image|twitter:image)" content=")[^"]*/g, (_,tag)=>tag+image)
    .replace(/(<meta (?:name|property)="(?:og:image:alt|twitter:image:alt)" content=")[^"]*/g, (_,tag)=>tag+title)
    .replace(/<title>.*?<\/title>/, () => "<title>" + title + "</title>")
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, tag) => tag + title)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, tag) => tag + description)
    .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, (_, tag) => tag + canonical)
    .replace(/(<meta name="robots" content=")[^"]*/, (_, tag) => tag + robots)
    .replace(/(<script id="site-schema" type="application\/ld\+json">).*?(<\/script>)/, (_, tag, end) => tag + schema + end);
}

export default function seoPlugin() {
  return {
    name: "aksara-route-metadata",
    transformIndexHtml(html, context) {
      const path = context.originalUrl?.split("?")[0] || "/";
      return renderHead(html, pages[path] ? path : "/");
    },
    writeBundle: {
      order: "post",
      sequential: true,
      handler({ dir }) {
        const html = readFileSync(join(dir, "index.html"), "utf8");
        const paths = Object.keys(pages);
        for (const path of [...paths.slice(1), "/admin", "/404", "/500", "/503", "/error"]) {
          writeFileSync(join(dir, path.slice(1).replace("/", "-") + ".html"), renderHead(html, path));
        }
        const urls = paths.map(path => "  <url><loc>" + origin + path + "</loc></url>").join("\n");
        writeFileSync(join(dir, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
      }
    }
  };
}
