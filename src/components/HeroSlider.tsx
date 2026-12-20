"use client";

import { useEffect, useRef, useState } from "react";
import { heroVideos } from "@/content/hero";
import { WhatsAppLink } from "./WhatsAppLink";

const nextIndex = (current: number, direction: number) =>
  (current + direction + heroVideos.length) % heroVideos.length;

export function HeroSlider() {
  const [layers, setLayers] = useState<[number, number]>([0, 1]);
  const [activeLayer, setActiveLayer] = useState<0 | 1>(0);
  const [paused, setPaused] = useState(false);
  const [blocked, setBlocked] = useState(false);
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
    if (!activeVideo || staticMode || paused) return;
    activeVideo.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
  }, [activeLayer, index, paused, staticMode]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      const activeVideo = videoRefs.current[activeLayer];
      if (!activeVideo) return;
      if (!entry.isIntersecting) {
        videoRefs.current.forEach((video) => video?.pause());
      } else if (!paused && !staticMode) {
        activeVideo.play().catch(() => setBlocked(true));
      }
    }, { threshold: 0.25 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [activeLayer, paused, staticMode]);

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

  const toggle = () => {
    setPaused((value) => !value);
    if (paused) {
      videoRefs.current[activeLayer]?.play().catch(() => setBlocked(true));
    } else {
      videoRefs.current.forEach((video) => video?.pause());
    }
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
            onEnded={() => isActive && !paused && move(1)}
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
      <div className="hero-controls" aria-label="Controles do vídeo">
        <button onClick={() => move(-1)} aria-label="Vídeo anterior">‹</button>
        <button onClick={toggle} aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}>{paused || blocked || staticMode ? "Reproduzir" : "Pausar"}</button>
        <button onClick={() => move(1)} aria-label="Próximo vídeo">›</button>
        <span>{String(index + 1).padStart(2, "0")} / {String(heroVideos.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
