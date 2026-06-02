# SupportDesk Academy 🎧

A practice sandbox to train as an **email customer support agent** for providers like
Yahoo Mail, Gmail, and Outlook — built to help you land your dream support job.

Built with **React + Vite**, **Tailwind CSS**, **shadcn-style UI**, and **lucide-react** icons.
No backend, no API keys, no accounts — everything runs in your browser.

## Features

- **🎙️ Voice Practice Call** — Answer a live call: a customer (male or female voice)
  speaks to you out loud, you reply with your **real voice**, the app **transcribes**
  what you said and tells you if you **Passed**, then reads the verdict back to you.
  _Uses the browser Web Speech API — works best in **Chrome** or **Edge**, and needs
  microphone permission._
- **📥 Ticket Queue** — Read realistic support tickets, draft a written reply, and get
  instant scored feedback against a model answer.
- **📚 Knowledge Base** — Searchable playbooks for password resets, hacked accounts,
  billing refunds, deliverability, tone, and more.
- **🧠 Quiz** — Multiple-choice questions on policy, tone, and troubleshooting.
- **📊 Dashboard** — Tracks tickets handled, quiz scores, articles read, and a daily
  streak. Progress is saved in `localStorage`.

## Run it

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
npm run lint     # lint
```

## Voice mode notes

The Voice Call uses two built-in browser APIs:

- **`speechSynthesis`** makes the customer talk (works in all modern browsers).
- **`SpeechRecognition` / `webkitSpeechRecognition`** transcribes your spoken reply
  (Chrome & Edge only). Other browsers will still hear the customer but can't score
  your voice.

You'll be asked for microphone permission the first time you press **Talk**. If you
deny it, the app shows a banner explaining how to enable it.

> This is a training simulator and is **not affiliated** with Yahoo, Google, or Microsoft.
