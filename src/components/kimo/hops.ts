/** The app's hop: crouch, leap, squash on landing. `height` is in % of his size. */
const hop = (height: number, start = 0, length = 1): Keyframe[] => [
  { offset: start, transform: "none", easing: "ease-out" },
  {
    offset: start + length * 0.17,
    transform: "translateY(2%) scale(1.07, 0.88)",
    easing: "ease-out",
  },
  {
    offset: start + length * 0.5,
    transform: `translateY(-${height}%) scale(0.95, 1.07)`,
    easing: "ease-in",
  },
  {
    offset: start + length * 0.86,
    transform: "scale(1.05, 0.93)",
    easing: "ease-out",
  },
];

const hops = {
  once: {
    frames: [...hop(9), { offset: 1, transform: "none" }],
    duration: 520,
  },
  thrice: {
    frames: [
      ...hop(8, 0, 0.4),
      ...hop(6, 0.4, 0.33),
      ...hop(3, 0.73, 0.27),
      { offset: 1, transform: "none" },
    ],
    duration: 1300,
  },
};

/** Lets him hop right away, also when he's still in the air. Not with Reduce Motion. */
export function makeHop(element: Element | null, times: keyof typeof hops) {
  if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  element.getAnimations().forEach((running) => running.cancel());
  const { frames, duration } = hops[times];
  element.animate(frames, { duration });
}
