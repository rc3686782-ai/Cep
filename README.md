# CEP2 – Session Automation Platform

A full-stack **session automation website** with chatbot, schedule, registration, attendance, certificates, feedback, quiz, content sharing, FAQ, and event management.

## Run the website

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## What’s included

| Page | Features |
|------|----------|
| **Home** | Hero, feature cards linking to all sections |
| **Schedule** | Real-time session list (date, time, speaker, venue, link), search |
| **Register** | Registration form, confirmation screen with participant ID |
| **Attendance** | QR / OTP / RFID / Face methods; OTP verification demo |
| **My Dashboard** | Upcoming sessions, certificates, quick links |
| **Feedback** | Submit feedback, analytics & AI summary placeholders |
| **Quiz** | Sample quiz, instant result and score |
| **Content** | Session PPTs, notes, recordings; released/scheduled |
| **FAQ** | Accordion FAQs; chatbot for live help |
| **Event Admin** | Timetable, speaker management, resource allocation |

- **Chatbot** (bottom-right): Answers questions about schedule, registration, attendance, certificates, quiz, feedback.

## Tech

- **React 18** + **Vite** + **React Router**
- **CSS** with variables (dark theme, teal/cyan accent)
- **Fonts**: Outfit, JetBrains Mono

## Docs

- **`AI_PROMPTS.md`** – Full list of 31 AI prompts used to design and power these features.
