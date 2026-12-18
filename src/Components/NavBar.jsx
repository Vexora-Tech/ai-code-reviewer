import { ArrowUpRightIcon, CodeIcon } from "./icons";

function NavBar() {
  return (
    <nav className="relative z-10 shrink-0 border-b border-white/[0.08] bg-white/[0.02] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-5 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30 ring-1 ring-white/20">
            <CodeIcon className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-bold tracking-tight text-white">
              CodeMate
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-zinc-400 sm:block">
              AI CODE REVIEWER
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 md:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            OpenRouter · Gemma 3
          </span>
          <a
            href="https://github.com/Vexora-Tech"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            GitHub
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-zinc-400" />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
