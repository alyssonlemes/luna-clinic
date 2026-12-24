import RichText from "@/components/ui/RichText";
import type { SiteContent } from "@/content/site-content";

export default function FAQ({ content }: { content: SiteContent["faq"] }) {
  return (
    <section id="perguntas-frequentes" className="py-24 bg-[#FAFCFF]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-[#315888] text-sm font-semibold tracking-widest uppercase mb-3 block">{content.eyebrow}</span>
          <h2 className="font-display text-3xl md:text-4xl text-luna-charcoal mb-4">
              <RichText text={content.title} />
            </h2>
          <p className="text-luna-gray leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {content.items.map((faq, index) => (
            <details
              key={index}
              className="reveal group bg-white rounded-2xl border border-[#315888]/15"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <summary className="cursor-pointer list-none p-5 font-semibold text-luna-charcoal flex items-center justify-between gap-3">
                <span>{faq.question}</span>
                <span className="text-[#315888] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-luna-gray text-sm leading-relaxed px-5 pb-5 -mt-2 whitespace-pre-line">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
