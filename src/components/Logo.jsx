import { LOGO } from "../data";

// The AdeoSpace wordmark. Transparent PNG (pale "adeo" + teal "space") that
// sits directly on the dark site background — no plate, no box.
export default function Logo({ height = 32 }) {
  return (
    <img
      src={LOGO}
      alt="AdeoSpace"
      className="block w-auto transition-transform duration-300 hover:scale-[1.03]"
      style={{ height: `${height}px` }}
    />
  );
}
