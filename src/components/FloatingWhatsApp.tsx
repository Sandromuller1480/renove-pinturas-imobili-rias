"use client";
import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";
export function FloatingWhatsApp(){return <WhatsAppLink message="Olá, Sandro! Conheci a Renove pelo site e gostaria de pedir um orçamento." origin="flutuante" className="floating-whatsapp"><Image src="/media/contato/whatsapp.png" alt="" width={56} height={56}/><span className="sr-only">Falar com a Renove pelo WhatsApp</span></WhatsAppLink>}
