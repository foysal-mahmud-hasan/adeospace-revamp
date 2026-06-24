// Hand-drawn SVG wave dividers that interlace the dark and light sections.
const DARK = "#050F14";
const LIGHT = "#F0FAFA";

const waveStyle = {
  display: "block",
  width: "100%",
  height: "72px",
  marginTop: "-1px",
  marginBottom: "-1px",
  position: "relative",
  zIndex: 10,
  flexShrink: 0,
};

// Transition from dark above to light below.
export function WaveDarkToLight() {
  return (
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={waveStyle}>
      <rect width="1440" height="72" fill={DARK} />
      <path
        d="M0,52 C200,18 420,64 660,36 C880,10 1080,58 1260,30 C1360,12 1420,42 1440,30 L1440,72 L0,72 Z"
        fill={LIGHT}
      />
    </svg>
  );
}

// Transition from light above to dark below.
export function WaveLightToDark() {
  return (
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={waveStyle}>
      <rect width="1440" height="72" fill={LIGHT} />
      <path
        d="M0,34 C200,62 420,18 660,46 C880,70 1080,26 1260,54 C1360,68 1420,40 1440,48 L1440,72 L0,72 Z"
        fill={DARK}
      />
    </svg>
  );
}
