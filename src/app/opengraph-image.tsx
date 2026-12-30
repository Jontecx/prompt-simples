import { ImageResponse } from "next/og";

export const alt =
  "Prompt Simples — Inteligência Artificial prática, sem complicação.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            Modelos prontos de IA
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#111827",
            }}
          >
            <span>Prompt </span>
            <span style={{ color: "#2563EB", marginLeft: 8 }}>Simples</span>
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
              display: "flex",
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#111827",
              letterSpacing: "-0.02em",
            }}
          >
            Prompt Simples — IA prática para pequenas empresas
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#4B5563",
              lineHeight: 1.4,
            }}
          >
            Guias objetivos e prompts prontos para vender, cobrar e organizar a
            rotina com ChatGPT, Claude e Gemini.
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
          <span>www.promptsimples.com.br</span>
          <span style={{ color: "#059669", fontWeight: 700 }}>
            Copie e use em segundos
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
