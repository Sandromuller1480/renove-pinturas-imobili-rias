"use client";

import Image from "next/image";
import { useState } from "react";
import { inspirations } from "@/content/inspiracoes";
import { WhatsAppLink } from "./WhatsAppLink";

export function InspirationTabs() {
  const tabs = ["Pinturas", "Texturas", "Drywall"] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>("Pinturas");
  const tabCopy = {
    Pinturas: "Paletas pensadas para criar atmosfera, continuidade e personalidade.",
    Texturas: "Acabamentos que transformam a luz e dão profundidade às superfícies.",
    Drywall: "Soluções sob medida para organizar, iluminar e valorizar cada espaço.",
  } as const;

  return (
    <>
      <div className="inspiration-toolbar">
        <div className="inspiration-tabs" role="tablist" aria-label="Categorias de inspiração">
          {tabs.map((item) => (
            <button key={item} role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}</button>
          ))}
        </div>
        <p className="inspiration-tab-copy" aria-live="polite">{tabCopy[tab]}</p>
      </div>
      <div className={`inspiration-grid inspiration-grid--${tab.toLowerCase()}`}>
        {inspirations.filter((item) => item.tab === tab).map((item) => (
          <article key={item.title} className="inspiration-card">
            {"image" in item ? (
              <div className="texture-art">
                <Image src={item.image} alt={`Amostra de ${item.title}`} fill sizes="(max-width: 600px) 100vw, 50vw" />
              </div>
            ) : (
              <div className="swatch-art" aria-label="Ilustração de composição de cores">
                {item.colors.map((color) => <span key={color} style={{ background: color }} />)}
              </div>
            )}
            <div className="inspiration-card-copy">
              <div className="inspiration-card-meta">
                <p className="project-kicker">{"image" in item ? "Acabamento em destaque" : "Paleta de inspiração"}</p>
                {"colors" in item && (
                  <span className="palette-dots" aria-hidden="true">
                    {item.colors.map((color) => <i key={color} style={{ background: color }} />)}
                  </span>
                )}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <WhatsAppLink message={`Olá, Sandro! Vi a ideia “${item.title}” no site da Renove. Como podemos adaptar ao meu ambiente?`} origin="inspiracao" service={item.title} className="text-link">Quero levar esta ideia para o meu ambiente</WhatsAppLink>
            </div>
          </article>
        ))}
      </div>
      {tab === "Texturas" && (
        <figure className="texture-showcase">
          <Image
            src="/media/inspiracoes/parede-marmorizada-dourada.webp"
            alt="Sala brasileira com parede marmorizada em tons de dourado, preto e cinza"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <figcaption>
            <p className="project-kicker">Ambiente em destaque</p>
            <h3>Textura que transforma a parede em protagonista</h3>
            <p>O efeito marmorizado combina movimento, profundidade e pontos dourados para criar uma sala única.</p>
            <WhatsAppLink message="Olá, Sandro! Gostei da parede marmorizada dourada mostrada na seção de inspirações. Quero conversar sobre este acabamento." origin="inspiracao" service="Parede marmorizada dourada" className="button button-light">Quero um ambiente assim</WhatsAppLink>
          </figcaption>
        </figure>
      )}
      <p className="color-note"><span aria-hidden="true">●</span> A tela e a iluminação alteram a percepção das cores. Recomendamos sempre um teste físico no ambiente.</p>
    </>
  );
}
