"use client";

type ResetButtonProps = {
  onReset: () => void;
};

export function ResetButton({ onReset }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="rounded-md border border-foreground/20 px-4 py-2 text-foreground transition-colors hover:bg-foreground/10"
    >
      Reset
    </button>
  );
}
