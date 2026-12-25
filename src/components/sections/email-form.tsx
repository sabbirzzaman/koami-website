"use client";

import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { copy } from "@/content/copy";

type Status = "idle" | "missing" | "wrong" | "closed";

const onGreen =
  "focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

/**
 * There's no email list yet, so nothing is sent or kept, and the form says so.
 * The field has no `name` for the same reason: without JavaScript the browser
 * would put the address in the page's URL.
 */
export function EmailForm() {
  const { form } = copy.closing;
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const invalid = status === "missing" || status === "wrong";

  return (
    <form
      noValidate
      className="mx-auto mt-7 w-full max-w-lg"
      onSubmit={(event) => {
        event.preventDefault();
        const validity = field.current?.validity;
        if (validity?.valid) {
          setStatus("closed");
          return;
        }
        setStatus(validity?.valueMissing ? "missing" : "wrong");
        field.current?.focus();
      }}
    >
      <label htmlFor={id} className="sr-only">
        {form.label}
      </label>
      <div className="flex flex-col gap-3 pb-1 sm:flex-row">
        <Input
          ref={field}
          id={id}
          type="email"
          required
          autoComplete="email"
          placeholder={form.placeholder}
          aria-invalid={invalid}
          aria-describedby={`${id}-note`}
          className={`border-white ${onGreen}`}
          onChange={() => setStatus("idle")}
        />
        <Button type="submit" size="lg" variant="sunny" className={onGreen}>
          {form.submit}
        </Button>
      </div>
      <p
        id={`${id}-note`}
        aria-live="polite"
        className="mt-3 min-h-[3em] font-bold text-pretty text-white sm:min-h-[1.5em]"
      >
        {form.notes[status]}
      </p>
    </form>
  );
}
