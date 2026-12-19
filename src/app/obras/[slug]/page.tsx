import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { obras } from "@/content/obras";
import { siteUrl } from "@/lib/url";
export function generateStaticParams(){return obras.map(({slug})=>({slug}))}
type ObraPageProps={params:Promise<{slug:string}>};
export async function generateMetadata({params}:ObraPageProps):Promise<Metadata>{const{slug}=await params;const obra=obras.find(item=>item.slug===slug);return obra?{title:`${obra.title} | Obras da Renove`,description:obra.description}:{}}
export default async function ObraPage({params}:ObraPageProps){const{slug}=await params;const obra=obras.find(item=>item.slug===slug);if(!obra)notFound();const message=`Olá, Sandro! Gostei do acabamento de ${obra.title}. Podemos conversar sobre algo parecido? ${siteUrl}/obras/${obra.slug}`;return <><Header inner/><main className="project-page"><section className="project-hero shell"><Link href="/#portfolio" className="back-link">Voltar ao portfólio</Link><p className="eyebrow">{obra.service}</p><h1>{obra.title}</h1><p>{obra.description}</p><div className="palette large" aria-label="Paleta aproximada da fotografia">{obra.palette.map(color=><i key={color} style={{background:color}}/>)}<span>Paleta aproximada da fotografia</span></div></section><section className="project-gallery shell">{obra.photos.map((photo,index)=><figure key={photo.src} className={index===0?"wide":""}><Image src={photo.src} alt={photo.alt} fill sizes={index===0?"100vw":"(max-width: 700px) 100vw, 50vw"} priority={index===0}/></figure>)}</section><section className="project-cta"><div className="shell"><p className="eyebrow light">Gostou deste projeto?</p><h2>Leve essa referência para a sua obra.</h2><WhatsAppLink message={message} origin="obra" service={obra.service} project={obra.id} className="button button-light">Quero esse acabamento</WhatsAppLink></div></section></main><FloatingWhatsApp/></>}
