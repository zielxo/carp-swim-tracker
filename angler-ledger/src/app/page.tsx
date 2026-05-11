import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-4xl font-bold tracking-tight text-emerald-400">
        The Angler's Ledger
      </h1>
      <p className="mt-4 text-slate-400">
        Private session logging for specimen carp anglers.
      </p>
    </main>
  );
}
