"use client";

import { KeyRound, LayoutTemplate, Newspaper } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/artigos", label: "Artigos", icon: Newspaper },
  { href: "/site", label: "Página inicial", icon: LayoutTemplate },
  { href: "/conta", label: "Minha conta", icon: KeyRound },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-colors ${
              active ? "bg-soft text-navy" : "text-slate hover:bg-soft hover:text-navy"
            }`}
          >
            <Icon size={17} className="hidden sm:block" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
