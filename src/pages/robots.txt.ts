import { root } from "../utils/routes";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    "User-agent: *\nAllow: /\nSitemap: " +
      new URL(root + "sitemap-index.xml", site),
  );
