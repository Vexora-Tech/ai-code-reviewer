import { languages } from "./constants/Languages";

/* Language rail: one button per supported language. Selecting a
   language loads its starter snippet into the editor (the richer
   sample for JavaScript, Hello World for the rest). */
export default function Button({ setFile, activeLang, setActiveLang, setCode }) {
  const handleLanguageClick = (lang) => {
    setActiveLang(lang);
    setFile(lang.file);
    setCode(lang.sample ?? lang.helloWorld);
  };

  return (
    <div
      className="slim-scroll flex flex-1 gap-1 overflow-x-auto p-2.5 sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto"
      role="listbox"
      aria-label="Programming language"
    >
      {languages.map((lang) => {
        const active = activeLang.key === lang.key;
        return (
          <button
            key={lang.key}
            type="button"
            role="option"
            aria-selected={active}
            onClick={() => handleLanguageClick(lang)}
            title={`${lang.name} — ${lang.file}`}
            className={`group flex shrink-0 items-center gap-2.5 rounded-xl px-2.5 py-[7px] text-left text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
              active
                ? "bg-gradient-to-r from-violet-500/[0.22] to-cyan-500/[0.10] text-white ring-1 ring-inset ring-violet-400/40"
                : "text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
            }`}
          >
            <span
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-md bg-zinc-100 p-[3px] transition ${
                active ? "opacity-100" : "opacity-75 group-hover:opacity-100"
              }`}
            >
              <img
                src={lang.icon}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="whitespace-nowrap">{lang.name}</span>
            <span
              aria-hidden="true"
              className={`ml-auto hidden h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 transition-opacity sm:block ${
                active ? "opacity-100" : "opacity-0"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
