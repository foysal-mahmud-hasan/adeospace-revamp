// Hand-drawn SVG wave dividers that interlace the dark and light sections.
//
// To blend seamlessly the wave's TOP color must equal the bottom edge of the
// section above it, and its BOTTOM color must equal the top edge of the section
// below it. Those are passed in explicitly per boundary (see App.jsx) because
// each section has a gradient background with a different edge colour.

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

const SHAPES = {
  a: "M0,52 C200,18 420,64 660,36 C880,10 1080,58 1260,30 C1360,12 1420,42 1440,30 L1440,72 L0,72 Z",
  b: "M0,34 C200,62 420,18 660,46 C880,70 1080,26 1260,54 C1360,68 1420,40 1440,48 L1440,72 L0,72 Z",
};

export function Wave({ top, bottom, shape = "a" }) {
  return (
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={waveStyle}>
      {/* top half = colour of the section above */}
      <rect width="1440" height="72" fill={top} />
      {/* the curve flows down into the colour of the section below */}
      <path d={SHAPES[shape]} fill={bottom} />
    </svg>
  );
}
