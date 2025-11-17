// app/page.tsx
import Link from "next/link";
import { StateSummary } from "@/lib/types";

async function getStates(): Promise<StateSummary[]> {
  const res = await fetch("http://localhost:3000/api/states", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch states");
  }
  return res.json();
}

export default async function Home() {
  const states = await getStates();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">
          US Crime Safety Map – Prototype
        </h1>
        <p className="mb-6 text-slate-300">
          This is an early version. Click a state to see its summary. Later this
          will become an interactive map with choropleth visualization.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {states.map((state) => (
            <Link
              key={state.stateCode}
              href={`/state/${state.stateCode}`}
              className="block border border-slate-700 rounded-lg p-4 hover:border-blue-500 transition"
            >
              <h2 className="text-xl font-semibold">{state.name}</h2>
              <p className="text-sm text-slate-400">
                Code: {state.stateCode}
              </p>
              <p className="mt-2 text-sm">
                Violent crime rate:{" "}
                <span className="font-mono">
                  {state.violentCrimeRate.toFixed(1)}
                </span>{" "}
                per 100k
              </p>
              <p className="text-sm">
                Property crime rate:{" "}
                <span className="font-mono">
                  {state.propertyCrimeRate.toFixed(1)}
                </span>{" "}
                per 100k
              </p>
              <p className="mt-2 text-sm">
                Safe score:{" "}
                <span className="font-semibold">{state.safeScore}/100</span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
