/**
 * www.<domain> -> <domain> (301). The hostname is `domain` in site.config.ts.
 * Deployed with `pnpm deploy:www`. It only needs deploying again if this file
 * or wrangler.www.jsonc changes.
 */
import { siteConfig } from "../site.config.ts";

export default {
  fetch(request: Request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = siteConfig.domain;
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
} satisfies ExportedHandler;
