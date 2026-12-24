import Image from "next/image";
import { Instagram, Heart } from "lucide-react";
import type { SiteContent } from "@/content/site-content";
import { mapsLink, openingHours, phoneDigits } from "@/lib/site";

type Props = { geral: SiteContent["geral"]; showBlog: boolean };

const sectionLinks = [
  { label: "Sobre a Clinica", href: "/#sobre" },
  { label: "Especialidades", href: "/#especialidades" },
  { label: "Fundadoras", href: "/#fundadoras" },
  { label: "Como Funciona", href: "/#como-funciona" },
  { label: "Perguntas Frequentes", href: "/#perguntas-frequentes" },
  { label: "Contato", href: "/#contato" },
];

export default function Footer({ geral, showBlog }: Props) {
  const quickLinks = showBlog
    ? [...sectionLinks, { label: "Blog", href: "/blog" }]
    : sectionLinks;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A2B53] text-white">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-36 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src={geral.footerLogo}
                alt="Luna Centro de Desenvolvimento Infantil"
                width={220}
                height={100}
                className="h-auto w-[180px] md:w-[220px] object-contain"
              />
            </div>
            
            <div className="flex gap-3 mt-5">
              <a
                href={geral.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#315888] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-luna-gray-light text-sm hover:text-[#8BA5C4] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Contato
            </h4>
            <ul className="space-y-3 text-luna-gray-light text-sm break-words">
              <li>
                📍
                <a
                  href={mapsLink(geral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 hover:text-white transition-colors"
                >
                  {geral.street}, {geral.city} - {geral.state}
                </a>
              </li>
              <li>
                📞
                <a href={`tel:+${phoneDigits(geral.whatsapp)}`} className="ml-1 hover:text-white transition-colors">
                  {geral.whatsapp}
                </a>
              </li>
              <li>
                ✉️
                <a href={`mailto:${geral.email}`} className="ml-1 hover:text-white transition-colors">
                  {geral.email}
                </a>
              </li>
              <li>🕐 {openingHours(geral).join(" | ")}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 lg:pr-20 xl:pr-0 flex flex-col lg:flex-row items-center justify-between gap-3 text-center text-luna-gray-light text-xs">
          <p>© {year} LUNA - Centro de Desenvolvimento Infantil. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Feito com <Heart size={12} className="text-[#8BA5C4] fill-[#8BA5C4]" /> para as crianças e suas famílias
          </p>
        </div>
      </div>
    </footer>
  );
}
