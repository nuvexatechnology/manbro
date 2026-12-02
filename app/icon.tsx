import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#091D12",
          borderRadius: 36,
        }}
      >
        <svg
          width="136"
          height="136"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 82V18L50 56L88 18V82H74V44L50 68L26 44V82H12Z"
            fill="#D4AF37"
          />
          <path
            d="M28 56L50 78L72 56V69L50 91L28 69V56Z"
            fill="#D4AF37"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
