"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-5 sm:gap-6">
      <p className="text-5xl font-semibold tabular-nums sm:text-6xl lg:text-7xl">
        {count}
      </p>
      <div className="grid w-full grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
        <button
          type="button"
          onClick={() => setCount((value) => Math.max(0, value - 1))}
          disabled={count === 0}
          className="w-full rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:py-3 sm:text-base"
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="w-full rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:px-6 sm:py-3 sm:text-base"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
