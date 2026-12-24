import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import LoginForm from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage() {
  if (await getUser()) redirect("/artigos");

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-10">
      <div className="w-full max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="LUNA" className="mb-8 w-36" />
        <h1 className="mb-1 text-2xl font-semibold">Entrar no painel</h1>
        <p className="mb-7 text-slate">Para atualizar o site e o blog da clínica.</p>
        <LoginForm />
      </div>
    </main>
  );
}
