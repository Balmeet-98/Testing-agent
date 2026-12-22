"use client";

import { useState } from "react";
import { Counter } from "./counter";
import { ResetButton } from "./reset-button";

export function CounterWithReset() {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 sm:gap-5">
      <Counter key={resetKey} />
      <ResetButton onReset={() => setResetKey((value) => value + 1)} />
    </div>
  );
}
