import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import PasswordForm from "./password-form";

export const metadata: Metadata = { title: "Minha conta" };

export default async function AccountPage() {
  const user = await requireUser();

  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold">Minha conta</h1>
      <p className="mb-7 text-slate">{user.name} · {user.email}</p>
      <div className="panel max-w-md">
        <h2 className="mb-5 text-lg font-semibold">Trocar senha</h2>
        <PasswordForm />
      </div>
    </>
  );
}
