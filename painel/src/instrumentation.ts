export async function register() {
  // O import precisa ficar dentro deste if: é assim que o Next o deixa fora do runtime edge.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { migrateWithRetry } = await import("@/lib/db");
    await migrateWithRetry();
  }
}
