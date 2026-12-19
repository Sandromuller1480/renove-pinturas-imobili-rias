"use client";
import { whatsappUrl } from "@/content/site";
declare global { interface Window { dataLayer?: Record<string, unknown>[] } }
export function WhatsAppLink({ message, origin, service, project, className = "button button-primary", children }: { message:string; origin:string; service?:string; project?:string; className?:string; children:React.ReactNode }) {
  return <a className={className} href={whatsappUrl(message)} target="_blank" rel="noreferrer" onClick={() => window.dataLayer?.push({ event:"whatsapp_click", origin, service, project })}>{children}</a>;
}
