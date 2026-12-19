"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WhatsAppLink } from "./WhatsAppLink";
const links = [["Início","#inicio"],["Portfólio","#portfolio"],["Serviços","#servicos"],["Inspirações","#inspiracoes"],["Quem é Sandro","#sandro"]];
export function Header({ inner=false }:{ inner?:boolean }) {
  const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(inner);
  useEffect(()=>{ const update=()=>setScrolled(inner||window.scrollY>48); update(); window.addEventListener("scroll",update,{passive:true}); const close=(event:KeyboardEvent)=>event.key==="Escape"&&setOpen(false); window.addEventListener("keydown",close); return()=>{window.removeEventListener("scroll",update);window.removeEventListener("keydown",close)} },[inner]);
  return <header className={`site-header ${scrolled||open?"is-solid":""}`}><div className="header-inner">
    <Link href={inner?"/":"#inicio"} className="brand" aria-label="Renove — página inicial"><Image src="/media/marca/logo-renove.png" alt="Renove Pintura Imobiliária" width={842} height={412} priority /></Link>
    <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}><span/><span/><span/><span className="sr-only">Abrir menu</span></button>
    <nav id="main-nav" className={open?"nav-open":""} aria-label="Navegação principal">{links.map(([label,href])=><Link key={href} href={inner?`/${href}`:href} onClick={()=>setOpen(false)}>{label}</Link>)}<WhatsAppLink message="Olá, Sandro! Conheci a Renove pelo site e gostaria de pedir um orçamento." origin="cabecalho" className="button button-header">Pedir orçamento</WhatsAppLink></nav>
  </div></header>;
}
