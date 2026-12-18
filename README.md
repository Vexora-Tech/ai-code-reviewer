![AI Code Reviewer banner](docs/assets/banner.svg)

![AI Code Reviewer screenshot](docs/assets/screenshot.png)

# AI Code Reviewer

An AI-powered code review application built with React, Vite, Tailwind CSS and the Monaco Editor. Paste code, choose a language and receive a structured review covering quality, explanation, bugs, syntax/runtime issues and improvement suggestions.

## Features

- Dark glass-panel workspace with a full 15-language rail: JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, Dart and R
- Monaco-powered editor with syntax highlighting, line numbers, file tab, copy/clear actions and live line/character counts
- Realistic sample code with a subtle bug to find, so the review flow is easy to try
- AI-generated code quality rating with a status pill in the response panel
- Step-by-step explanation of what the code does
- Detection of potential bugs, logical errors and syntax/runtime issues
- Practical improvement suggestions, Markdown-rendered output and copy-review action
- Rich empty state and loading skeleton while the review is generated
- Clear in-app setup message when no API key is configured

## Tech stack

- React
- Vite
- Tailwind CSS
- Monaco Editor
- React Markdown
- OpenRouter API (Gemma 3)

## Getting started

```bash
git clone https://github.com/Vexora-Tech/AI-Code-Reviewer.git
cd AI-Code-Reviewer
npm install
cp .env.example .env   # then add your own OpenRouter API key
npm run dev
```

## API key setup

The app sends review requests to OpenRouter using `VITE_OPENROUTER_API_KEY` from a local `.env` file (see `.env.example`). `.env` is git-ignored — never commit a real key.

> Security note: Vite embeds `VITE_*` variables in the browser bundle, so anyone visiting a deployed site could extract the key. That is fine for local/personal use, but for a public deployment route requests through a backend proxy that keeps the key server-side.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Future improvements

- Move API calls behind a secure backend proxy
- Support file upload and GitHub repository import
- Add review history
- Add tests and a live demo

## Author

Built by [Vansh Kumar](https://github.com/Vexora-Tech).
