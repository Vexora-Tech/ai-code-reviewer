import CodeArea from "./Components/CodeArea";
import OutputArea from "./Components/OutputArea";
import NavBar from "./Components/NavBar";
import React, { useState } from "react";
import { languages } from "./Components/constants/Languages";
import { URL, API_KEY, HAS_API_KEY } from "./Components/constants/constants";

export default function App() {
  const [code, setCode] = useState(languages[0].sample ?? languages[0].helloWorld);
  const [activeLang, setActiveLang] = useState(languages[0]);
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResponse = async () => {
    setResponse("");
    setError("");
    if (!HAS_API_KEY) {
      setError(
        "No OpenRouter API key is configured, so the review can't be sent. Copy .env.example to .env, set VITE_OPENROUTER_API_KEY to your own key, and restart the dev server.",
      );
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemma-3-4b-it:free",
          messages: [
            {
              role: "user",
              content: `You are an expert-level software developer, skilled in writing efficient, clean, and advanced code.
I'm sharing a piece of code written in ${activeLang.key}.
Your job is to deeply review this code and provide the following:

1️⃣ A quality rating: Better, Good, Normal, or Bad.
2️⃣ Detailed suggestions for improvement, including best practices and advanced alternatives.
3️⃣ A clear explanation of what the code does, step by step.
4️⃣ A list of any potential bugs or logical errors, if found.
5️⃣ Identification of syntax errors or runtime errors, if present.
6️⃣ Solutions and recommendations on how to fix each identified issue.

Analyze it like a senior developer reviewing a pull request.

Code: ${code}`,
            },
          ],
        }),
      });
      const data = await res.json().catch(() => null);
      const responseData = data?.choices?.[0]?.message?.content;
      if (!res.ok || !responseData) {
        throw new Error(
          data?.error?.message ||
            `The AI service responded with status ${res.status}. Check that VITE_OPENROUTER_API_KEY in your .env file holds a valid OpenRouter API key.`,
        );
      }
      setResponse(responseData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while contacting the AI service. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#07090f] font-sans text-zinc-100 lg:h-screen">
      {/* Ambient background: soft violet/cyan glows over a faint grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/[0.16] blur-[120px]" />
        <div className="absolute -bottom-48 right-0 h-96 w-[28rem] rounded-full bg-cyan-500/[0.10] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <NavBar />

      <header className="relative z-10 flex shrink-0 flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 pb-5 pt-6 lg:px-8">
        <div className="min-w-0">
          <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-white sm:text-[30px]">
            Review code like a{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              senior engineer
            </span>
            .
          </h1>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-zinc-400">
            Paste a snippet in any of 15 languages and get a structured AI
            review — quality rating, bug scan, explanation and fixes.
          </p>
        </div>

        <dl className="hidden gap-3 md:flex">
          {[
            ["15", "languages"],
            ["6-point", "review"],
            ["Monaco", "editor"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-center backdrop-blur-sm"
            >
              <dt className="order-2 mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500">
                {label}
              </dt>
              <dd className="order-1 text-base font-bold leading-none text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <main className="relative z-10 grid min-h-0 flex-1 gap-5 px-5 pb-6 lg:grid-cols-[1.12fr_1fr] lg:px-8">
        <CodeArea
          code={code}
          setCode={setCode}
          handleResponse={handleResponse}
          activeLang={activeLang}
          setActiveLang={setActiveLang}
          loading={loading}
        />
        <OutputArea response={response} loading={loading} error={error} />
      </main>
    </div>
  );
}
