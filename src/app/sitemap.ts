import type { MetadataRoute } from "next";
import { obras } from "@/content/obras";
import { siteUrl } from "@/lib/url";
export default function sitemap():MetadataRoute.Sitemap{return[{url:siteUrl,priority:1},...obras.map(({slug})=>({url:`${siteUrl}/obras/${slug}`,priority:.8}))]}
