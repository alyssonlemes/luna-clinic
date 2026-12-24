import RichText from "@/components/ui/RichText";
import type { SiteContent } from "@/content/site-content";

const photoStyles = [
  { background: "from-[#E8EEF5] to-[#EDF2F8]", badge: "bg-[#315888]" },
  { background: "from-[#E3EBF4] to-[#EEF3F9]", badge: "bg-[#8BA5C4]" },
];

export default function Founders({ content }: { content: SiteContent["founders"] }) {
  return (
    <section id="fundadoras" className="py-24 bg-[#F5F8FC]">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.items.map((f, i) => (
            <div
              key={i}
              className={`reveal rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Photo area */}
              <div
                className={`bg-gradient-to-br ${photoStyles[i % photoStyles.length].background} h-64 md:h-72 flex items-center justify-center relative overflow-hidden`}
              >
                <img
                  src={f.photo}
                  alt={f.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: `center ${f.photoPosition}%` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2B53]/35 via-[#0A2B53]/10 to-transparent" />
                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/15" />
                <div className="absolute bottom-4 left-4 w-14 h-14 rounded-full bg-white/10" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                  <div className={`${photoStyles[i % photoStyles.length].badge} text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm whitespace-nowrap`}>
                    {f.cref}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold text-luna-charcoal mb-1">
                  {f.name}
                </h3>
                <p className="text-[#315888] font-medium text-sm mb-4">
                  {f.title}
                </p>
                <p className="text-luna-gray text-sm leading-relaxed mb-5 whitespace-pre-line">
                  {f.bio}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {f.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#E8EEF5] text-[#315888] text-xs px-3 py-1 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
