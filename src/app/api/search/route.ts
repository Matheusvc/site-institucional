import { NextResponse, type NextRequest } from "next/server";
import { searchServer } from "@/lib/search/server";
import { clientIp } from "@/lib/security/client-ip";
import { rateLimit } from "@/lib/security/rate-limit";

export async function GET(request: NextRequest) {
  if (!rateLimit(`search:${clientIp(request.headers)}`, 60, 60_000)) {
    return NextResponse.json({ error: "Muitas buscas em sequência. Aguarde um minuto." }, { status: 429 });
  }
  const { query, hits } = await searchServer(request.nextUrl.searchParams.get("q") ?? "", 10);
  return NextResponse.json(
    {
      query,
      results: hits.map((h) => ({
        type: h.doc.type,
        title: h.doc.title,
        description: h.doc.description,
        url: h.doc.href,
        category: h.doc.category ?? null,
        score: Number(h.score.toFixed(2)),
      })),
    },
    { headers: { "cache-control": "public, max-age=60" } },
  );
}
