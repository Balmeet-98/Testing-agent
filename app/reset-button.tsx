"use client";

type ResetButtonProps = {
  onReset: () => void;
};

export function ResetButton({ onReset }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="w-full rounded-md border border-foreground/20 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10 sm:w-auto sm:min-w-40 sm:px-6 sm:text-base"
    >
      Reset
    </button>
  );
}
