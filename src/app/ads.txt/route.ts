import { NextResponse } from "next/server";

const PLACEHOLDER_PUB_ID = "pub-0000000000000000";

function normalizePublisherId(raw?: string): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/^ca-/i, "");
  if (!/^pub-\d{10,20}$/.test(cleaned)) return null;
  if (cleaned === PLACEHOLDER_PUB_ID) return null;
  return cleaned;
}

export function GET() {
  const pubId = normalizePublisherId(
    process.env.ADSENSE_PUBLISHER_ID || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
  );

  const body = pubId
    ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
    : "# ads.txt pendente de aprovacao do Google AdSense (nenhum identificador ativo)\n";

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
