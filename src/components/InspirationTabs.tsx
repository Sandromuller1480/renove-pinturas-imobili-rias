"use client";

import Image from "next/image";
import { useState } from "react";
import { inspirations } from "@/content/inspiracoes";
import { WhatsAppLink } from "./WhatsAppLink";

export function InspirationTabs() {
  const tabs = ["Pinturas", "Texturas", "Drywall"] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>("Pinturas");

  return (
    <>
      <div className="inspiration-tabs" role="tablist" aria-label="Categorias de inspiração">
        {tabs.map((item) => (
          <button key={item} role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}</button>
        ))}
      </div>
      <div className="inspiration-grid">
        {inspirations.filter((item) => item.tab === tab).map((item) => (
          <article key={item.title} className="inspiration-card">
            {"image" in item ? (
              <div className="texture-art">
                <Image src={item.image} alt={`Amostra de ${item.title}`} fill sizes="(max-width: 600px) 100vw, 50vw" />
              </div>
            ) : (
              <div className="swatch-art" aria-label="Ilustração de composição de cores">
                {item.colors.map((color, index) => <span key={color} style={{ background: color, width: `${58 - index * 12}%` }} />)}
              </div>
            )}
            <p className="project-kicker">{"image" in item ? "Amostra de textura" : "Ilustração de referência"}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <WhatsAppLink message={`Olá, Sandro! Vi a ideia “${item.title}” no site da Renove. Como podemos adaptar ao meu ambiente?`} origin="inspiracao" service={item.title} className="text-link">Quero conversar sobre esta ideia</WhatsAppLink>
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
        </figure>
      )}
      <p className="color-note">A tela e a iluminação alteram a percepção das cores. Recomendamos sempre um teste físico no ambiente.</p>
    </>
  );
}
