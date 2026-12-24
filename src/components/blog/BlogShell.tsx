import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { SiteContent } from "@/content/site-content";

export default function BlogShell({
  geral,
  children,
}: {
  geral: SiteContent["geral"];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-hidden">
      <Navbar geral={geral} showBlog />
      <main className="min-h-[70vh] bg-[#F5F8FC] pt-32 md:pt-36 pb-24">{children}</main>
      <Footer geral={geral} showBlog />
      <WhatsAppButton geral={geral} />
    </div>
  );
}
