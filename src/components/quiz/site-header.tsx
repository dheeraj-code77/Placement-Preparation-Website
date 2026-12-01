export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 select-none items-center justify-center rounded-xl bg-ink font-display text-sm font-semibold tracking-tight text-background"
        >
          CC
        </div>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[15px] font-semibold tracking-tight text-ink">Career Catalyst</p>
          <p className="truncate text-[11px] text-ink-soft sm:text-xs">Disha Placement Cell · IIT Patna</p>
        </div>
      </div>
    </header>
  )
}
