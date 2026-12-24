import { ExternalLink, LogOut } from "lucide-react";
import Nav from "@/components/nav";
import { requireUser } from "@/lib/auth";
import { env } from "@/lib/env";
import { logoutAction } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="md:grid md:min-h-dvh md:grid-cols-[15rem_1fr]">
      <header className="border-b border-line bg-white md:border-r md:border-b-0">
        <div className="flex flex-col gap-2 px-4 py-3 md:sticky md:top-0 md:h-dvh md:gap-6 md:px-4 md:py-7">
          <div className="flex items-center justify-between md:px-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="LUNA" className="w-24 md:w-28" />
            <form action={logoutAction} className="md:hidden">
              <button className="icon-btn" aria-label="Sair"><LogOut size={18} /></button>
            </form>
          </div>
          <Nav />
          <div className="mt-auto hidden md:block">
            <a href={env.siteUrl} target="_blank" rel="noopener" className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate hover:bg-soft hover:text-navy">
              <ExternalLink size={17} /> Ver o site
            </a>
            <form action={logoutAction}>
              <button className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate hover:bg-soft hover:text-navy">
                <LogOut size={17} /> Sair
              </button>
            </form>
            <p className="mt-3 truncate border-t border-line px-3 pt-4 text-sm text-slate">{user.name}</p>
          </div>
        </div>
      </header>
      <main className="min-w-0 px-4 py-7 md:px-10 md:py-10">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
