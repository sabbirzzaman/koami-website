import { Kimo } from "@/components/kimo/kimo";
import type { KimoFaceName } from "@/components/kimo/faces";
import { Sign } from "./sign";

/**
 * Kimo holding up what's left for today. As wide as `--kimo`, which a parent
 * sets; the sign sticks out on his right hand's side by a third of that.
 */
export function KimoWithSign({
  face,
  still = false,
}: {
  face: KimoFaceName;
  /** Shows the final amount right away, without counting down. */
  still?: boolean;
}) {
  return (
    <>
      <Sign still={still} />
      <Kimo face={face} className="block w-full">
        {/* The arm that holds the sign. */}
        <path
          d="M25 73C15 81 2 81 -9 75"
          fill="none"
          stroke="#f2b93b"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </Kimo>
    </>
  );
}
