import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionForm from "@/components/section-form";
import { requireUser } from "@/lib/auth";
import { getSection } from "@/lib/content";
import { env } from "@/lib/env";
import { isSectionKey, sections } from "@/lib/schema";

type Props = { params: Promise<{ secao: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { secao } = await params;
  return { title: isSectionKey(secao) ? sections[secao].title : "Página inicial" };
}

export default async function SectionPage({ params }: Props) {
  await requireUser();
  const { secao } = await params;
  if (!isSectionKey(secao)) notFound();

  return (
    <>
      <Link href="/site" className="mb-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
        <ArrowLeft size={16} /> Página inicial
      </Link>
      <h1 className="mb-2 text-2xl font-semibold">{sections[secao].title}</h1>
      <p className="mb-7 text-slate">{sections[secao].description}</p>
      <SectionForm section={secao} initial={await getSection(secao)} siteUrl={env.siteUrl} />
    </>
  );
}
