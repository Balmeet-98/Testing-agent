"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-5xl font-semibold tabular-nums">{count}</p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount((value) => Math.max(0, value - 1))}
          disabled={count === 0}
          className="rounded-md bg-foreground px-4 py-2 text-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="rounded-md bg-foreground px-4 py-2 text-background"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
