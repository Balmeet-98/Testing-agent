import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-foreground/10 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8 xl:px-10 2xl:max-w-[90rem] 2xl:px-12">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground font-mono text-sm font-bold text-background"
          >
            #
          </span>
          <span>Counter</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
