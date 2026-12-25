import { Kimo } from "@/components/kimo/kimo";
import { copy } from "@/content/copy";
import { Fact } from "./fact";
import styles from "./facts.module.css";

const arm = { fill: "none", stroke: "#f2b93b", strokeWidth: 7 } as const;

/** Four small Kimos, each with a move of his own. */
export function Facts() {
  const { facts } = copy.hero;

  return (
    <ul className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-2 content-center gap-x-3 gap-y-4 px-4 pb-6 sm:px-5 md:grid-cols-4 lg:gap-x-5">
      <Fact {...facts.taps} tint="bg-[#fff4dc]" move="flip" order={0}>
        <Kimo face="watching">
          <path
            d="M95 84C102 86 106 84 109 80"
            strokeLinecap="round"
            {...arm}
          />
          <g className={styles.coin}>
            <circle cx="112" cy="66" r="14" fill="#f59e0b" />
            <circle cx="112" cy="66" r="9" fill="#ffd66b" />
          </g>
        </Kimo>
      </Fact>
      <Fact {...facts.tones} tint="bg-[#eaf6ee]" move="wave" order={1}>
        <Kimo face="hello" />
      </Fact>
      <Fact {...facts.logins} tint="bg-[#eceafb]" move="grow" order={2}>
        <Kimo face="content">
          <g className={styles.plant}>
            <path d="M106 80V62" stroke="#1f8f4e" strokeWidth="4" />
            <path
              d="M106 67C98 58 88 60 86 64C93 71 101 71 106 67Z"
              fill="#3ccb7f"
            />
            <path
              d="M106 63C113 54 124 55 126 60C120 67 111 67 106 63Z"
              fill="#22b066"
            />
          </g>
          <path d="M95 78H117L113 98H99Z" fill="#c2410c" />
          <path d="M92 92C95 96 98 96 101 94" strokeLinecap="round" {...arm} />
        </Kimo>
      </Fact>
      <Fact {...facts.currencies} tint="bg-[#e6eefd]" move="jump" order={3}>
        <Kimo
          face="dreaming"
          behind={
            <rect
              className={styles.pack}
              x="8"
              y="50"
              width="104"
              height="54"
              rx="18"
              fill="#4b3bb0"
            />
          }
        >
          <g fill="none" stroke="#4b3bb0" strokeWidth="7">
            <path d="M31 48C26 64 26 84 32 101" />
            <path d="M89 48C94 64 94 84 88 101" />
          </g>
        </Kimo>
      </Fact>
    </ul>
  );
}
