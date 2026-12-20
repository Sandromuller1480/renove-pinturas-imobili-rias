"use client";

import { useEffect, useRef, useState } from "react";
import { heroVideos } from "@/content/hero";
import { WhatsAppLink } from "./WhatsAppLink";

const nextIndex = (current: number, direction: number) =>
  (current + direction + heroVideos.length) % heroVideos.length;

export function HeroSlider() {
  const [layers, setLayers] = useState<[number, number]>([0, 1]);
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const index = layers[activeLayer];
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = typeof navigator !== "undefined" && "connection" in navigator && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  const staticMode = reduced || saveData;

  useEffect(() => {
    const activeVideo = videoRefs.current[activeLayer];
    const inactiveVideo = videoRefs.current[activeLayer === 0 ? 1 : 0];
    inactiveVideo?.pause();
    if (!activeVideo || staticMode) return;
    activeVideo.play().catch(() => undefined);
  }, [activeLayer, index, staticMode]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      const activeVideo = videoRefs.current[activeLayer];
      if (!activeVideo) return;
      if (!entry.isIntersecting) {
        videoRefs.current.forEach((video) => video?.pause());
      } else if (!staticMode) {
        activeVideo.play().catch(() => undefined);
      }
    }, { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [activeLayer, staticMode]);

  const move = (direction: number) => {
    const incomingLayer: 0 | 1 = activeLayer === 0 ? 1 : 0;
    const incomingIndex = nextIndex(index, direction);
    setLayers((current) => {
      const updated: [number, number] = [...current];
      updated[incomingLayer] = incomingIndex;
      return updated;
    });
    setActiveLayer(incomingLayer);
  };

  return (
    <section id="inicio" ref={sectionRef} className="hero" aria-label="Destaque em vídeo">
      {layers.map((videoIndex, layerIndex) => {
        const item = heroVideos[videoIndex];
        const isActive = layerIndex === activeLayer;
        return (
          <video
            ref={(element) => { videoRefs.current[layerIndex] = element; }}
            key={`hero-layer-${layerIndex}`}
            className={`hero-video ${isActive ? "is-active" : ""}`}
            src={!staticMode ? item.src : undefined}
            poster={item.poster}
            muted
            playsInline
            preload={isActive ? "auto" : "metadata"}
            aria-hidden={!isActive}
            aria-label={isActive ? `Vídeo de obra ${videoIndex + 1} de ${heroVideos.length}` : undefined}
            onEnded={() => isActive && move(1)}
            onError={() => isActive && move(1)}
          />
        );
      })}
      <div className="hero-shade" />
      <div className="hero-content shell">
        <p className="eyebrow light">Renove Pinturas Imobiliárias e Drywall</p>
        <h1>Da pintura à mão livre ao acabamento de alto padrão.</h1>
        <p className="hero-copy">Somos uma equipe especializada e certificada. Trabalhamos em obras novas e reformas, da pintura convencional aos murais artísticos, texturas e projetos em drywall.</p>
        <div className="hero-actions">
          <a href="#portfolio" className="button button-light">Ver nossas obras</a>
          <WhatsAppLink message="Olá, Sandro! Conheci a Renove pelo site e gostaria de pedir um orçamento." origin="hero">Pedir orçamento</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
