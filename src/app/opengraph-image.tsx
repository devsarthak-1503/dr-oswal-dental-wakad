import { ImageResponse } from "next/og";

export const alt =
  "Dr. Oswal's Orthodontic & Multispeciality Dental Care · Wakad, Pune — Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh)";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F9F8F5",
          padding: 40,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "2px solid #112233",
            backgroundColor: "#F9F8F5",
            padding: "48px 58px",
          }}
        >
          {/* Top Brand Bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderBottom: "1px solid #E3DFD6",
              paddingBottom: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#112233",
                  border: "1px solid #9A7442",
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.5 22.5C6.5 13 10.7 7.5 16 7.5C21.3 7.5 25.5 13 25.5 22.5"
                    stroke="#F5F3EE"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.5 23C11.5 24.9 13.7 25.7 16 25.7C18.3 25.7 20.5 24.9 22.5 23"
                    stroke="#9A7442"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="16"
                    y1="4.5"
                    x2="16"
                    y2="10.5"
                    stroke="#9A7442"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: "#9A7442",
                    textTransform: "uppercase",
                  }}
                >
                  Orthodontic &amp; Multispeciality Dental Care
                </span>
                <span
                  style={{
                    fontSize: 14,
                    letterSpacing: "0.1em",
                    color: "#57636E",
                    marginTop: 4,
                    textTransform: "uppercase",
                  }}
                >
                  Opposite Phoenix Mall of the Millennium · Wakad, Pune
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #9A7442",
                backgroundColor: "#EFECE5",
                padding: "10px 18px",
                fontSize: 15,
                fontWeight: 600,
                color: "#112233",
                letterSpacing: "0.08em",
              }}
            >
              5.0★ (273+ GOOGLE REVIEWS)
            </div>
          </div>

          {/* Center Hero Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              marginBottom: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: "#112233",
              }}
            >
              Dr. Oswal&apos;s Orthodontic &amp;
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 600,
                lineHeight: 1.15,
                color: "#9A7442",
                marginTop: 6,
              }}
            >
              Multispeciality Dental Care · Wakad, Pune
            </div>
            <div
              style={{
                display: "flex",
                width: 84,
                height: 3,
                backgroundColor: "#9A7442",
                marginTop: 24,
                marginBottom: 22,
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 25,
                fontWeight: 500,
                color: "#121E2A",
              }}
            >
              Dr. Shrenik Vijay Oswal · MDS, PGIMER Chandigarh (AIR-1)
            </div>
          </div>

          {/* Bottom Proof Bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              backgroundColor: "#112233",
              color: "#F5F3EE",
              padding: "20px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 14,
                fontSize: 19,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#C7A97C" }}>
                5.0★ (273+ Google Reviews)
              </span>
              <span style={{ color: "#9A7442" }}>·</span>
              <span>ABMH Honorary Consultant</span>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 18,
                color: "#F5F3EE",
                letterSpacing: "0.02em",
              }}
            >
              +91 77218 11155 · Mon–Sat 11 AM–2 PM &amp; 5 PM–8 PM
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
