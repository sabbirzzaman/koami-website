export type KimoMouth = "smile" | "grin" | "talk" | "cheer";

export type KimoFace = {
  /** Where the pupils rest, in drawing units. */
  lookAt?: readonly [x: number, y: number];
  /** Eyes squeezed shut with joy. */
  happyEyes?: boolean;
  eyeHighlights?: boolean;
  cheeks?: boolean;
  mouth: KimoMouth;
  waving?: boolean;
  /** Both arms up, with an extra little leaf. */
  armsUp?: boolean;
};

/** Faces from the app (`sprout_face.dart`). */
export const faces = {
  hello: {
    lookAt: [2, 1],
    eyeHighlights: true,
    cheeks: true,
    mouth: "grin",
    waving: true,
  },
  cheerful: { lookAt: [2, 1], mouth: "grin" },
  talking: { lookAt: [3, 0], mouth: "talk" },
  /** On this page only, made of the same parts. */
  laughing: { happyEyes: true, cheeks: true, mouth: "cheer", waving: true },
  watching: { lookAt: [3, -1], mouth: "smile" },
  content: { happyEyes: true, cheeks: true, mouth: "grin" },
  dreaming: {
    lookAt: [0, -3],
    eyeHighlights: true,
    cheeks: true,
    mouth: "smile",
  },
  cheering: { happyEyes: true, cheeks: true, mouth: "cheer", armsUp: true },
} as const satisfies Record<string, KimoFace>;

export type KimoFaceName = keyof typeof faces;
