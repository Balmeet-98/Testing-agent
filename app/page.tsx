import { CounterWithReset } from "./counter-with-reset";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <section
        aria-labelledby="counter-heading"
        className="w-full max-w-sm rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8 text-center shadow-sm"
      >
        <h1
          id="counter-heading"
          className="mb-1 text-lg font-semibold tracking-tight text-foreground"
        >
          Counter
        </h1>
        <p className="mb-6 text-sm text-foreground/60">
          Increment, decrement, or reset the count below.
        </p>
        <CounterWithReset />
      </section>
    </main>
  );
}
