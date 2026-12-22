import { CounterWithReset } from "./counter-with-reset";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 xl:px-10 2xl:max-w-[90rem] 2xl:px-12">
      <section
        aria-labelledby="counter-heading"
        className="w-full max-w-md rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 text-center shadow-sm sm:max-w-lg sm:p-8 md:max-w-xl lg:max-w-2xl lg:p-10 xl:max-w-3xl xl:p-12 2xl:max-w-4xl"
      >
        <h1
          id="counter-heading"
          className="mb-1 text-lg font-semibold tracking-tight text-foreground sm:mb-2 sm:text-xl lg:text-2xl"
        >
          Counter
        </h1>
        <p className="mb-6 text-sm text-foreground/60 sm:mb-8 sm:text-base">
          Increment, decrement, or reset the count below.
        </p>
        <CounterWithReset />
      </section>
    </main>
  );
}
