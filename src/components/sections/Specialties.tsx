import RichText from "@/components/ui/RichText";
import type { SiteContent } from "@/content/site-content";

const cardStyles = [
  "bg-[#EDF2F8] border-[#315888]/25",
  "bg-[#EAF0F7] border-[#0A2B53]/20",
  "bg-[#E3EBF4] border-[#8BA5C4]/45",
  "bg-[#E8EEF5] border-[#315888]/35",
  "bg-[#E8EEF5] border-[#315888]/35",
  "bg-[#EDF2F8] border-[#0A2B53]/25",
  "bg-[#E3EBF4] border-[#315888]/25",
];

export default function Specialties({ content }: { content: SiteContent["specialties"] }) {
  const firstRow = content.items.slice(0, 4);
  const secondRow = content.items.slice(4);

  return (
    <section id="especialidades" className="py-24 bg-[#F5F8FC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="text-[#315888] text-sm font-semibold tracking-widest uppercase mb-3 block">{content.eyebrow}</span>
          <h2 className="font-display text-3xl md:text-4xl text-luna-charcoal mb-4">
              <RichText text={content.title} />
            </h2>
          <p className="text-luna-gray leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {firstRow.map((s, i) => (
            <div
              key={i}
              className={`reveal group rounded-3xl p-7 border ${cardStyles[i % cardStyles.length]} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {s.icon}
              </div>
              <h3 className="font-display font-semibold text-luna-charcoal text-lg mb-3 leading-snug">
                {s.title}
              </h3>
              <p className="text-luna-gray text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondRow.map((s, i) => (
            <div
              key={i}
              className={`reveal group rounded-3xl p-7 border ${cardStyles[(i + 4) % cardStyles.length]} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default`}
              style={{ transitionDelay: `${(i + 4) * 60}ms` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {s.icon}
              </div>
              <h3 className="font-display font-semibold text-luna-charcoal text-lg mb-3 leading-snug">
                {s.title}
              </h3>
              <p className="text-luna-gray text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
