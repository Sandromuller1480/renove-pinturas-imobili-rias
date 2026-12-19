"use client";
import { useEffect, useRef, useState } from "react";
import { heroVideos } from "@/content/hero";
import { WhatsAppLink } from "./WhatsAppLink";
export function HeroSlider() {
  const [index,setIndex]=useState(0); const [paused,setPaused]=useState(false); const [blocked,setBlocked]=useState(false); const videoRef=useRef<HTMLVideoElement>(null); const sectionRef=useRef<HTMLElement>(null);
  const reduced=typeof window!=="undefined"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData=typeof navigator!=="undefined"&&"connection" in navigator&&Boolean((navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData); const staticMode=reduced||saveData;
  useEffect(()=>{const video=videoRef.current;if(!video||staticMode||paused)return;video.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true))},[index,paused,staticMode]);
  useEffect(()=>{const section=sectionRef.current;if(!section)return;const observer=new IntersectionObserver(([entry])=>{const video=videoRef.current;if(!video)return;if(!entry.isIntersecting)video.pause();else if(!paused&&!staticMode)video.play().catch(()=>setBlocked(true))},{threshold:.25});observer.observe(section);return()=>observer.disconnect()},[paused,staticMode]);
  const move=(direction:number)=>setIndex(current=>(current+direction+heroVideos.length)%heroVideos.length); const toggle=()=>{setPaused(value=>!value);if(paused)videoRef.current?.play().catch(()=>setBlocked(true));else videoRef.current?.pause()}; const item=heroVideos[index];
  return <section id="inicio" ref={sectionRef} className="hero" aria-label="Destaque em vídeo"><video ref={videoRef} key={item.src} className="hero-video" poster={item.poster} muted playsInline preload="metadata" onEnded={()=>!paused&&move(1)} onError={()=>move(1)} aria-label={`Vídeo de obra ${index+1} de ${heroVideos.length}`}>{!staticMode&&<source src={item.src} type="video/mp4"/>}</video><div className="hero-shade"/>
    <div className="hero-content shell"><p className="eyebrow light">Renove Pinturas Imobiliárias e Drywall</p><h1>Da pintura à mão livre ao acabamento de alto padrão.</h1><p className="hero-copy">Somos uma equipe especializada e certificada. Trabalhamos em obras novas e reformas, da pintura convencional aos murais artísticos, texturas e projetos em drywall.</p><div className="hero-actions"><a href="#portfolio" className="button button-light">Ver nossas obras</a><WhatsAppLink message="Olá, Sandro! Conheci a Renove pelo site e gostaria de pedir um orçamento." origin="hero">Pedir orçamento</WhatsAppLink></div></div>
    <div className="hero-controls" aria-label="Controles do vídeo"><button onClick={()=>move(-1)} aria-label="Vídeo anterior">‹</button><button onClick={toggle} aria-label={paused?"Reproduzir vídeo":"Pausar vídeo"}>{paused||blocked||staticMode?"Reproduzir":"Pausar"}</button><button onClick={()=>move(1)} aria-label="Próximo vídeo">›</button><span>{String(index+1).padStart(2,"0")} / {String(heroVideos.length).padStart(2,"0")}</span></div>
  </section>;
}
