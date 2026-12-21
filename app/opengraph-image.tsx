import { ImageResponse } from "next/og";

export const alt =
  "Abdul Kaleem — Senior UX for Complex Enterprise Systems";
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
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#F7F5EF",
          color: "#171816",
          padding: "44px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #DDD9CF",
            padding: "56px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#68738A",
              fontSize: 20,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <span>Abdul Kaleem</span>
            <span>Specialist UX Designer</span>
          </div>
          <section
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 500,
                letterSpacing: -2,
                lineHeight: 1.05,
                maxWidth: 950,
              }}
            >
              Senior UX for Complex Enterprise Systems
            </div>
            <div
              style={{
                color: "#68738A",
                fontSize: 27,
                letterSpacing: 0,
              }}
            >
              15+ years · Enterprise UX · AI-assisted systems
            </div>
          </section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#2457C5",
              fontSize: 21,
              letterSpacing: 1,
            }}
          >
            <div
              style={{
                width: 36,
                height: 2,
                backgroundColor: "#2457C5",
              }}
            />
            kaleem-ux-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    size,
  );
}
