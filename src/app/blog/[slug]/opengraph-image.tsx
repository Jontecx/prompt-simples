import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";
import { getTopicBySlug, SITE_CONFIG } from "@/lib/site-config";

export const alt = "Prompt Simples — Modelos prontos de IA para pequenas empresas";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  const title = post?.title || SITE_CONFIG.name;
  const topic = getTopicBySlug(post?.topic);
  const badge = topic?.name || post?.category || "Prompt Simples";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "64px",
          borderTop: "16px solid #2563EB",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#EFF6FF",
              color: "#1D4ED8",
              border: "2px solid #BFDBFE",
              borderRadius: "999px",
              padding: "10px 24px",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {badge}
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Prompt <span style={{ color: "#2563EB" }}>Simples</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#111827",
              letterSpacing: "-0.02em",
            }}
          >
            {title.length > 95 ? `${title.slice(0, 92)}...` : title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#4B5563",
              lineHeight: 1.4,
            }}
          >
            Modelos prontos de IA para copiar e usar na pequena empresa
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E5E7EB",
            paddingTop: "24px",
            fontSize: 24,
            color: "#6B7280",
          }}
        >
          <span>promptsimples.com.br</span>
          <span style={{ color: "#059669", fontWeight: 700 }}>
            Copie e use em segundos
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
