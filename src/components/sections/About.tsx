import RichText from "@/components/ui/RichText";
import type { SiteContent } from "@/content/site-content";

export default function About({ content }: { content: SiteContent["about"] }) {
  return (
    <section id="sobre" className="py-24 bg-[#FAFCFF]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <div className="reveal-left">
            <div className="relative max-w-[420px] lg:max-w-none">
              <div className="w-full max-w-[420px] h-[420px] rounded-[2rem] relative overflow-hidden shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url("${content.image}")` }}
                  aria-hidden="true"
                />
              </div>

              {/* Stats card */}
              <div className="absolute bottom-4 right-16">
                <div className="bg-white shadow-xl rounded-[999px] px-8 py-5">
                  <div className="text-center">
                    <p className="font-display text-2xl font-bold text-[#315888]">
                      {content.statNumber}
                    </p>
                    <p className="text-luna-gray text-xs mt-0.5">
                      {content.statLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div className="reveal">
            <span className="text-[#315888] text-sm font-semibold tracking-widest uppercase mb-3 block">{content.eyebrow}</span>
            <h2 className="font-display text-3xl md:text-4xl text-luna-charcoal mb-6 leading-tight">
              <RichText text={content.title} />
            </h2>

            <div className="space-y-5 mb-8">
              {content.text.split(/\n{2,}/).map((paragraph, i) => (
                <p key={i} className="text-luna-gray leading-relaxed whitespace-pre-line">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>


            {/* Values */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 sm:gap-4">
              {content.values.map((v, i) => (
                <div
                  key={i}
                  className="bg-[#F5F8FC] rounded-2xl px-2 py-4 sm:p-4 text-center hover:shadow-md transition-shadow duration-200"
                >
                  <div className="text-2xl mb-2">{v.icon}</div>
                  <p className="font-semibold text-luna-charcoal text-sm">
                    {v.title}
                  </p>
                  <p className="text-luna-gray text-xs mt-1">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
