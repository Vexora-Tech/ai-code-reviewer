import React, { useState } from "react";
import Markdown from "react-markdown";
import { PuffLoader } from "react-spinners";
import {
  AlertIcon,
  BugIcon,
  CheckIcon,
  CopyIcon,
  GaugeIcon,
  LightbulbIcon,
  ListChecksIcon,
  SparklesIcon,
} from "./icons";

/* The four things the review prompt actually asks the model for. */
const REVIEW_POINTS = [
  {
    icon: GaugeIcon,
    title: "Quality rating",
    text: "An honest Better / Good / Normal / Bad verdict on your code.",
    accent: "text-violet-300 bg-violet-500/[0.12] ring-violet-400/25",
  },
  {
    icon: BugIcon,
    title: "Bug & error scan",
    text: "Potential bugs, logical errors and runtime issues, with fixes.",
    accent: "text-rose-300 bg-rose-500/[0.12] ring-rose-400/25",
  },
  {
    icon: ListChecksIcon,
    title: "Step-by-step explanation",
    text: "What the code does, walked through line by line.",
    accent: "text-cyan-300 bg-cyan-500/[0.12] ring-cyan-400/25",
  },
  {
    icon: LightbulbIcon,
    title: "Improvement ideas",
    text: "Best practices and cleaner, more advanced alternatives.",
    accent: "text-amber-300 bg-amber-500/[0.12] ring-amber-400/25",
  },
];

function StatusPill({ loading, response, error }) {
  if (loading) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/[0.12] px-2.5 py-1 text-[11px] font-semibold text-amber-300 ring-1 ring-inset ring-amber-400/25">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
        Reviewing
      </span>
    );
  }
  if (error) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/[0.12] px-2.5 py-1 text-[11px] font-semibold text-rose-300 ring-1 ring-inset ring-rose-400/25">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-300" />
        Failed
      </span>
    );
  }
  if (response) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/[0.12] px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/25">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        Review complete
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-zinc-400 ring-1 ring-inset ring-white/10">
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
      Ready
    </span>
  );
}

export default function OutputArea({ response, loading, error }) {
  const [copied, setCopied] = useState(false);

  const copyResponse = async () => {
    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — leave the button state unchanged */
    }
  };

  return (
    <section
      aria-label="AI review"
      className="rise-in-delayed flex min-h-[480px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e17]/90 shadow-2xl shadow-black/50 ring-1 ring-black/40 lg:min-h-0"
    >
      <div className="flex h-[52px] shrink-0 items-center gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 sm:px-5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-500/[0.14] text-violet-300 ring-1 ring-inset ring-violet-400/25">
          <SparklesIcon className="h-4.5 w-4.5" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-sm font-semibold text-white">AI Review</span>
          <span className="hidden truncate text-[11px] text-zinc-500 sm:block">
            Quality · Bugs · Explanation · Fixes
          </span>
        </span>
        <span className="flex-1" />
        {response && !loading && (
          <button
            type="button"
            onClick={copyResponse}
            title="Copy review"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {copied ? (
              <CheckIcon className="h-4 w-4 text-emerald-400" />
            ) : (
              <CopyIcon className="h-4 w-4" />
            )}
            <span className="hidden xl:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
        )}
        <StatusPill loading={loading} response={response} error={error} />
      </div>

      <div className="slim-scroll min-h-0 flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col items-center px-8 py-14" aria-live="polite">
            <PuffLoader color="#a78bfa" size={64} speedMultiplier={1} />
            <p className="mt-6 text-sm font-semibold text-zinc-100">
              Reviewing your code…
            </p>
            <p className="mt-1 text-center text-[13px] text-zinc-500">
              Reading it like a senior developer on a pull request.
            </p>
            <div className="mt-10 w-full max-w-md space-y-3" aria-hidden="true">
              <div className="skeleton-line h-3.5 w-2/5 rounded-full" />
              <div className="skeleton-line h-3.5 w-full rounded-full" />
              <div className="skeleton-line h-3.5 w-11/12 rounded-full" />
              <div className="skeleton-line h-3.5 w-3/5 rounded-full" />
              <div className="skeleton-line mt-6 h-3.5 w-1/3 rounded-full" />
              <div className="skeleton-line h-3.5 w-full rounded-full" />
              <div className="skeleton-line h-3.5 w-4/5 rounded-full" />
            </div>
          </div>
        ) : response ? (
          <div className="review-markdown px-6 py-5 sm:px-7">
            <Markdown>{response}</Markdown>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-9 sm:px-8">
            {error && (
              <div
                role="alert"
                className="mb-7 flex w-full items-start gap-3 rounded-xl border border-rose-400/25 bg-rose-500/[0.08] px-4 py-3.5 text-left"
              >
                <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-rose-200">
                    The review couldn&apos;t be completed
                  </span>
                  <span className="mt-0.5 block break-words text-[13px] leading-relaxed text-rose-200/70">
                    {error}
                  </span>
                </span>
              </div>
            )}

            <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-600/25 to-cyan-500/15 text-violet-300 ring-1 ring-inset ring-violet-400/30">
              <SparklesIcon className="h-7 w-7" />
              <span
                className="absolute -inset-3 -z-10 rounded-[28px] bg-violet-600/15 blur-xl"
                aria-hidden="true"
              />
            </span>
            <h3 className="mt-5 text-center text-lg font-bold tracking-tight text-white">
              Your review will appear here
            </h3>
            <p className="mt-1.5 max-w-sm text-center text-sm leading-relaxed text-zinc-400">
              Paste a snippet, pick a language, and hit{" "}
              <span className="font-semibold text-zinc-200">Review code</span> —
              here&apos;s what you&apos;ll get back:
            </p>

            <div className="mt-7 grid w-full gap-3 sm:grid-cols-2">
              {REVIEW_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-white/[0.16] hover:bg-white/[0.05]"
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-lg ring-1 ring-inset ${point.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-zinc-100">{point.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{point.text}</p>
                  </div>
                );
              })}
            </div>

            <ol className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 font-mono text-[11px] text-zinc-500">
              {["1 · Paste code", "2 · Pick a language", "3 · Review"].map((step, i) => (
                <React.Fragment key={step}>
                  {i > 0 && <span aria-hidden="true" className="text-zinc-700">→</span>}
                  <li className="rounded-full bg-white/[0.04] px-2.5 py-1 ring-1 ring-inset ring-white/[0.08]">
                    {step}
                  </li>
                </React.Fragment>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
