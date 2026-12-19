import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/url";
const manrope=Manrope({subsets:["latin"],variable:"--font-manrope",display:"swap"});
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:"Renove Pinturas Imobiliárias e Drywall | Sandro Müller",description:site.description,alternates:{canonical:"/"},icons:{icon:"/media/marca/simbolo-renove.png",apple:"/media/marca/simbolo-renove.png"},openGraph:{title:"Renove Pinturas Imobiliárias e Drywall",description:site.description,url:"/",images:["/media/portfolio/casa-01-01.webp"],locale:"pt_BR",type:"website"}};
export default function RootLayout({children}:LayoutProps<"/">){return <html lang="pt-BR" className={manrope.variable}><body>{children}</body></html>}
