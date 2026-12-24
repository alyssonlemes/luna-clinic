import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Specialties from "@/components/sections/Specialties";
import Differentials from "@/components/sections/Differentials";
import Founders from "@/components/sections/Founders";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import LatestPosts from "@/components/sections/LatestPosts";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/ui/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getPosts, getSiteContent } from "@/lib/cms";
import { absoluteUrl, jsonLd, phoneDigits, siteUrl } from "@/lib/site";

export const revalidate = 300;

export default async function Home() {
  const [content, posts] = await Promise.all([getSiteContent(), getPosts()]);
  const { geral } = content;
  const showBlog = posts.length > 0;

  const openingHours = [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: geral.weekdayOpen,
      closes: geral.weekdayClose,
    },
    { days: ["Saturday"], opens: geral.saturdayOpen, closes: geral.saturdayClose },
  ].filter((period) => period.opens && period.closes);

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteUrl}/#organization`,
    name: "LUNA - Centro de Desenvolvimento Infantil",
    image: absoluteUrl(content.hero.image),
    url: siteUrl,
    telephone: `+${phoneDigits(geral.whatsapp)}`,
    email: geral.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: geral.street,
      addressLocality: geral.city,
      addressRegion: geral.state,
      postalCode: geral.zip,
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "City",
      name: geral.city,
    },
    openingHoursSpecification: openingHours.map((period) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: period.days,
      opens: period.opens,
      closes: period.closes,
    })),
    sameAs: [geral.instagramUrl],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }}
      />
      <Navbar geral={geral} showBlog={showBlog} />
      <Hero content={content.hero} geral={geral} />
      <ScrollReveal />
      <About content={content.about} />
      <Specialties content={content.specialties} />
      <Differentials content={content.differentials} geral={geral} />
      <Founders content={content.founders} />
      <HowItWorks content={content.howItWorks} geral={geral} />
      <Testimonials content={content.testimonials} />
      {showBlog && <LatestPosts posts={posts.slice(0, 3)} />}
      <FAQ content={content.faq} />
      <CTA content={content.cta} geral={geral} />
      <Contact content={content.contact} geral={geral} />
      <Footer geral={geral} showBlog={showBlog} />
      <WhatsAppButton geral={geral} />
    </main>
  );
}
