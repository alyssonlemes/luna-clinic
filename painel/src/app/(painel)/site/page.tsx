import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { sections } from "@/lib/schema";

export const metadata: Metadata = { title: "Página inicial" };

export default async function SitePage() {
  await requireUser();

  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold">Página inicial</h1>
      <p className="mb-7 text-slate">Escolha a parte do site que quer mudar. Elas estão na ordem da página.</p>
      <ul className="overflow-hidden rounded-xl border border-line bg-white">
        {Object.entries(sections).map(([key, section]) => (
          <li key={key} className="border-b border-line last:border-b-0">
            <Link href={`/site/${key}`} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-page -outline-offset-2">
              <span className="flex-1">
                <span className="block font-semibold">{section.title}</span>
                <span className="block text-sm text-slate">{section.description}</span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-mist" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
