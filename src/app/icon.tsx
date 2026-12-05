import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "64px",
          height: "64px",
          background: "#fbf7f1",
          border: "4px solid #6d5b90",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#6d5b90",
          fontSize: 36,
          fontFamily: "Georgia",
        }}
      >
        W
      </div>
    ),
    { ...size },
  );
}
