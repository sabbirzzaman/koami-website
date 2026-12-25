"use client";

import { useState } from "react";
import { Choices } from "@/components/cards/choices";
import { Kimo } from "@/components/kimo/kimo";
import { copy } from "@/content/copy";
import styles from "./compare.module.css";

const { compare } = copy;
const faces = ["cheerful", "watching", "laughing"] as const;

const row =
  "grid grid-cols-2 gap-x-2 md:grid-cols-[1fr_1.25fr_1.25fr] md:gap-x-0";
const cell = "px-3 py-3 text-left sm:px-4 md:px-6 md:py-5";

/**
 * On a phone every row becomes its question with the two answers under it.
 * The roles are written out because `display: grid` can drop a table's own.
 */
export function CompareTable() {
  const [picked, setPicked] = useState(0);
  const way = compare.ways[picked];

  return (
    <>
      <Choices
        className="mt-6"
        label={compare.lead}
        options={compare.ways.map(({ pick }) => pick)}
        value={picked}
        onChange={setPicked}
      />
      <div className="relative mt-24 md:mt-12">
        <Kimo
          face={faces[picked]}
          className="absolute right-1/4 bottom-full -mb-5 w-28 translate-x-1/2 md:right-[17.86%] md:w-32"
        />
        <table
          role="table"
          aria-labelledby="compare-title"
          className="relative block overflow-hidden rounded-xl border-2 bg-card px-3 pb-3 md:p-0"
        >
          <thead role="rowgroup" className="block">
            <tr role="row" className={row}>
              <th role="columnheader" className="sr-only md:not-sr-only">
                <span className="sr-only">{compare.job}</span>
              </th>
              <th
                role="columnheader"
                className={`${cell} text-lg leading-tight font-black md:text-xl`}
              >
                {way.name}
              </th>
              <th
                role="columnheader"
                className={`${cell} text-lg leading-tight font-black text-primary md:bg-accent md:text-xl`}
              >
                {copy.brand}
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="block">
            {compare.rows.map(({ job, koami }, index) => (
              <tr key={job} role="row" className={`${row} border-t-2`}>
                <th
                  role="rowheader"
                  className="col-span-2 px-3 pt-4 pb-2 text-left font-extrabold sm:px-4 md:col-span-1 md:px-6 md:py-5"
                >
                  {job}
                </th>
                <td
                  role="cell"
                  className={`${cell} font-semibold text-soft-foreground`}
                >
                  <span key={picked} className={styles.swap}>
                    {way.answers[index]}
                  </span>
                </td>
                <td
                  role="cell"
                  className={`${cell} mb-3 rounded-lg bg-accent font-bold text-accent-foreground md:mb-0 md:rounded-none`}
                >
                  {koami}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
