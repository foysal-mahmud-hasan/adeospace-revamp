import { LOGO } from "../data";

// The AdeoSpace logo chip: a glossy white pill with a sweeping shimmer.
export default function Logo({ height = 32 }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderRadius: "10px",
        padding: "5px 12px",
        background: "rgba(255,255,255,0.96)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "0 4px 20px rgba(0,0,0,0.3), 0 1px 4px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,1)",
        transition:
          "box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 8px 36px rgba(0,0,0,0.35), 0 0 0 1.5px rgba(45,212,191,0.4), inset 0 1px 0 rgba(255,255,255,1)";
        e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 4px 20px rgba(0,0,0,0.3), 0 1px 4px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,1)";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          borderRadius: "10px 10px 50% 50% / 10px 10px 30px 30px",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(110deg, transparent 28%, rgba(255,255,255,0.9) 48%, transparent 68%)",
          animation: "logoShimmer 4s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: 3,
          borderRadius: "inherit",
        }}
      />
      <img
        src={LOGO}
        alt="AdeoSpace"
        style={{
          height: `${height}px`,
          width: "auto",
          display: "block",
          position: "relative",
          zIndex: 1,
        }}
      />
    </div>
  );
}
