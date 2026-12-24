import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-5 py-20">
      <h1 className="mb-2 text-2xl font-semibold">Página não encontrada</h1>
      <p className="mb-6 text-slate">O artigo pode ter sido excluído.</p>
      <Link href="/artigos" className="btn btn-primary">Ir para os artigos</Link>
    </main>
  );
}
