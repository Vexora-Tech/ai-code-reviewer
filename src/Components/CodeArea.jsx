import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import Button from "./Button";
import { CheckIcon, CopyIcon, SparklesIcon, TrashIcon } from "./icons";
import { languages } from "./constants/Languages";

/* Monaco theme matched to the panel colour so the editor blends
   into the card instead of sitting in a grey box. */
function defineTheme(monaco) {
  monaco.editor.defineTheme("codemate-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": "#0b0e17",
      "editor.lineHighlightBackground": "#ffffff0d",
      "editorLineNumber.foreground": "#52525b",
      "editorLineNumber.activeForeground": "#a78bfa",
      "editorCursor.foreground": "#22d3ee",
      "editor.selectionBackground": "#8b5cf655",
      "editor.inactiveSelectionBackground": "#8b5cf633",
      "editorIndentGuide.background1": "#ffffff14",
      "editorIndentGuide.activeBackground1": "#8b5cf666",
      "scrollbarSlider.background": "#ffffff1f",
      "scrollbarSlider.hoverBackground": "#ffffff38",
      "scrollbarSlider.activeBackground": "#ffffff4d",
    },
  });
}

export default function CodeArea({
  code,
  setCode,
  handleResponse,
  activeLang,
  setActiveLang,
  loading,
}) {
  const [file, setFile] = useState(languages[0].file);
  const [copied, setCopied] = useState(false);

  const lineCount = code ? code.split("\n").length : 0;
  const charCount = code ? code.length : 0;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — leave the button state unchanged */
    }
  };

  const handleReview = () => {
    if (code === activeLang.helloWorld) {
      alert("Please write some code - you know this will return Hello, World!");
    } else if (!code || !code.trim()) {
      alert("The editor is empty — paste some code first, then hit Review.");
    } else {
      handleResponse();
    }
  };

  const iconButtonClass =
    "hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:inline-flex";

  return (
    <section
      aria-label="Code editor"
      className="rise-in flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e17]/90 shadow-2xl shadow-black/50 ring-1 ring-black/40 sm:flex-row lg:min-h-0"
    >
      {/* Language rail */}
      <div className="flex shrink-0 flex-col border-b border-white/[0.08] bg-white/[0.02] sm:w-[136px] sm:border-b-0 sm:border-r">
        <div className="hidden items-center justify-between px-4 pb-1 pt-4 sm:flex">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Languages
          </span>
          <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-400 ring-1 ring-inset ring-white/10">
            {languages.length}
          </span>
        </div>
        <Button
          setFile={setFile}
          activeLang={activeLang}
          setActiveLang={setActiveLang}
          setCode={setCode}
        />
      </div>

      {/* Editor column */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-white/[0.08] bg-white/[0.02] px-3 sm:px-4">
          <span className="inline-flex min-w-0 items-center gap-2 rounded-lg bg-white/[0.05] px-3 py-1.5 font-mono text-[13px] text-zinc-100 ring-1 ring-inset ring-white/10">
            <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded bg-zinc-100 p-[2px]">
              <img
                src={activeLang.icon}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="truncate">{file}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
          </span>

          <span className="flex-1" />

          <button type="button" onClick={copyCode} className={iconButtonClass} title="Copy code">
            {copied ? (
              <CheckIcon className="h-4 w-4 text-emerald-400" />
            ) : (
              <CopyIcon className="h-4 w-4" />
            )}
            <span className="hidden xl:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={() => setCode("")}
            className={iconButtonClass}
            title="Clear editor"
          >
            <TrashIcon className="h-4 w-4" />
            <span className="hidden xl:inline">Clear</span>
          </button>

          <button
            type="button"
            onClick={handleReview}
            disabled={loading}
            className="ml-1 inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 ring-1 ring-inset ring-white/20 transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5"
          >
            {loading ? (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            ) : (
              <SparklesIcon className="h-4 w-4" />
            )}
            {loading ? "Reviewing…" : "Review code"}
          </button>
        </div>

        <div className="min-h-0 flex-1">
          <Editor
            height="100%"
            theme="codemate-dark"
            beforeMount={defineTheme}
            language={activeLang.key}
            value={code}
            onChange={(value) => setCode(value ?? "")}
            loading={
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                Loading editor…
              </div>
            }
            options={{
              fontSize: 14.5,
              lineHeight: 23,
              fontFamily:
                "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
              fontLigatures: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              wordWrap: "on",
              lineNumbers: "on",
              renderLineHighlight: "all",
              tabSize: 2,
              autoClosingBrackets: "always",
              autoClosingQuotes: "always",
              bracketPairColorization: { enabled: true },
              smoothScrolling: true,
              cursorBlinking: "smooth",
              cursorSmoothCaretAnimation: "on",
              formatOnPaste: true,
              formatOnType: true,
              suggestOnTriggerCharacters: true,
              quickSuggestions: true,
              padding: { top: 18, bottom: 18 },
              scrollbar: {
                vertical: "auto",
                horizontal: "auto",
                verticalScrollbarSize: 10,
                horizontalScrollbarSize: 10,
              },
            }}
          />
        </div>

        <div className="flex h-8 shrink-0 items-center gap-4 border-t border-white/[0.08] bg-white/[0.02] px-4 font-mono text-[11px] text-zinc-500">
          <span className="text-zinc-400">{activeLang.name}</span>
          <span>
            {lineCount} {lineCount === 1 ? "line" : "lines"}
          </span>
          <span>{charCount} chars</span>
          <span className="ml-auto hidden sm:inline">Monaco Editor</span>
        </div>
      </div>
    </section>
  );
}
