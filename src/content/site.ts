export const site = {
  name: "Renove Pinturas Imobiliárias e Drywall", shortName: "Renove",
  phoneDisplay: "(65) 99692-3551", phone: "5565996923551",
  instagram: "https://www.instagram.com/renovepinturasimobiliarias/",
  facebook: "https://www.facebook.com/profile.php?id=61579921170484",
  description: "Conheça as obras da Renove em pintura residencial e comercial, texturas, murais artísticos e drywall. Solicite um orçamento com Sandro Müller.",
};

export const services = [
  { title: "Pintura de obra nova", text: "Cuidamos da preparação das superfícies à pintura final de paredes, tetos e fachadas." },
  { title: "Reformas e repintura", text: "Avaliamos o estado da pintura existente e planejamos a renovação das cores e dos acabamentos." },
  { title: "Pintura de alto padrão", text: "Damos atenção especial à uniformidade das superfícies, aos recortes e aos encontros entre materiais.", filter: "Interiores" },
  { title: "Pintura artística e letreiros", text: "Criamos murais, desenhos e letras à mão livre para dar identidade a casas e espaços comerciais." },
  { title: "Texturas e efeitos decorativos", text: "Trabalhamos com diferentes relevos e efeitos, dos acabamentos discretos às paredes de destaque." },
  { title: "Drywall", text: "Executamos forros, sancas, divisórias internas, nichos, painéis e móveis em drywall conforme o projeto." },
];

export function whatsappUrl(message: string) { return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`; }
