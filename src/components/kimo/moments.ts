/** What happens to the big Kimo: he's tapped, or has something to cheer about. */
export type KimoMoment = "tap" | "cheer" | "calm";

type Listener = (moment: KimoMoment) => void;

const listeners = new Set<Listener>();

/** The hero's buttons sit above the scene, so they tell him through here. */
export function tellKimo(moment: KimoMoment) {
  listeners.forEach((listener) => listener(moment));
}

/** Returns the function that stops listening. */
export function onKimoMoment(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
