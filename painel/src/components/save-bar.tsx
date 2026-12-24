import type { Result } from "@/app/actions";

/** Barra fixa com o resultado do último salvamento e os botões da página. */
export default function SaveBar({ result, dirty, children }: {
  result: Result | null; dirty: boolean; children: React.ReactNode;
}) {
  const message =
    result && (!result.ok || !dirty) ? result.message : dirty ? "Há alterações não salvas." : "";
  const failed = result && !result.ok;

  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-line bg-white px-4 py-3 md:-mx-10 md:px-10">
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-3">
        <p role="status" className={`min-w-48 flex-1 text-sm font-medium ${failed ? "text-red-700" : result?.ok && !dirty ? "text-emerald-700" : "text-slate"}`}>
          {message}
        </p>
        <div className="flex flex-wrap gap-2">{children}</div>
      </div>
    </div>
  );
}
