// app/api/states/route.ts
import { NextResponse } from "next/server";
import { StateSummary } from "@/lib/types";
import states from "@/data/states_summary.json";

export async function GET() {
  const data = states as StateSummary[];
  return NextResponse.json(data);
}
