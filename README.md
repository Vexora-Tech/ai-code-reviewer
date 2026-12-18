# AI Code Reviewer

An AI-powered code review application built with React, Vite, Tailwind CSS and the Monaco Editor. Paste code, choose a language and receive a structured review covering quality, explanation, bugs, syntax/runtime issues and improvement suggestions.

## Features

- Monaco-powered code editor with syntax highlighting and line numbers
- Language selection for JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, Dart and R
- AI-generated code quality rating
- Step-by-step explanation of what the code does
- Detection of potential bugs, logical errors and syntax/runtime issues
- Practical improvement suggestions and fixes
- Markdown-rendered review output
- Responsive split-screen editor and response layout
- Loading state while the review is generated

## Tech stack

- React
- Vite
- Tailwind CSS
- Monaco Editor
- React Markdown
- OpenRouter API

## Getting started

```bash
git clone https://github.com/Vexora-Tech/AI-Code-Reviewer.git
cd AI-Code-Reviewer
npm install
npm run dev
```

## API key setup

The app sends review requests to OpenRouter. Add your own OpenRouter API key in `src/Components/constants/constants.js` before running it locally.

> Never commit a real API key. For a production deployment, move the request behind a backend or serverless function so the key is not exposed in browser code.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Future improvements

- Move API calls behind a secure backend
- Add copy/download review actions
- Support file upload and GitHub repository import
- Add review history
- Add tests and a live demo

## Author

Built by [Vansh Dhaka](https://github.com/Vexora-Tech).
