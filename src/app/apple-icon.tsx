import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#112233",
          border: "4px solid #9A7442",
        }}
      >
        <svg
          width="116"
          height="116"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.5 22.5C6.5 13 10.7 7.5 16 7.5C21.3 7.5 25.5 13 25.5 22.5"
            stroke="#F5F3EE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.5 23C11.5 24.9 13.7 25.7 16 25.7C18.3 25.7 20.5 24.9 22.5 23"
            stroke="#9A7442"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <line
            x1="16"
            y1="4.5"
            x2="16"
            y2="10.5"
            stroke="#9A7442"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
