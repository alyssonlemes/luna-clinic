import RichText from "@/components/ui/RichText";
import type { SiteContent } from "@/content/site-content";
import { whatsappLink } from "@/lib/site";

type Props = { content: SiteContent["differentials"]; geral: SiteContent["geral"] };

const cardStyles = [
  "bg-[#E8EEF5] border border-[#315888]/30",
  "bg-[#E3EBF4] border border-[#8BA5C4]/35",
  "bg-[#EDF2F8] border border-[#315888]/25",
  "bg-[#EAF0F7] border border-[#0A2B53]/20",
];

export default function Differentials({ content, geral }: Props) {
  return (
    <section className="py-24 bg-[#FAFCFF] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left — text */}
          <div className="reveal-left">
            <span className="text-[#315888] text-sm font-semibold tracking-widest uppercase mb-3 block">{content.eyebrow}</span>
            <h2 className="font-display text-3xl md:text-4xl text-luna-charcoal mb-6 leading-tight">
              <RichText text={content.title} />
            </h2>
            <p className="text-luna-gray leading-relaxed mb-8">
              {content.text}
            </p>

            <a
              href={whatsappLink(geral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#315888] text-white px-7 py-3.5 rounded-full font-medium hover:bg-[#0A2B53] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              {content.cta}
              <span>→</span>
            </a>
          </div>

          {/* Right — cards 2x2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {content.items.map((d, i) => (
              <div
                key={i}
                className={`reveal rounded-3xl p-6 ${cardStyles[i % cardStyles.length]} hover:shadow-md hover:-translate-y-1 transition-all duration-300`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-3">{d.icon}</div>
                <h3 className="font-display font-semibold text-luna-charcoal text-base mb-2">
                  {d.title}
                </h3>
                <p className="text-luna-gray text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
