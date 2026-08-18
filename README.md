# CodeAlpha - Language Translation Tool

**CodeAlpha Artificial Intelligence Internship — Task 1**

A web-based language translation tool built with React. Users enter text, select a source and target language, and receive an instant translation — with copy-to-clipboard and text-to-speech support.

---

## Overview

This project fulfills Task 1 of the CodeAlpha AI internship: build a UI where a user can enter text, select source/target languages, send it to a translation API, and display the result clearly, with optional usability features.

---

## Features

| Feature | Description |
|---|---|
| Language selection | 20 supported languages via dropdown (source + target) |
| Real-time translation | Calls the MyMemory Translation API on submit |
| Swap languages | One-click button to reverse source/target and re-use the translated text as new input |
| Copy to clipboard | Copies the translated text with one click |
| Text-to-speech | Reads the translated text aloud using the browser's Web Speech API |
| Error handling | Validates empty input and identical source/target language selections |

---

## Tech Stack

- **Frontend:** React (Vite)
- **Translation API:** MyMemory Translation API (free, no API key required)
- **Speech:** Web Speech API (`SpeechSynthesisUtterance`)

---

## How It Works

1. User enters text and selects a source and target language
2. On clicking **Translate**, input is validated (non-empty, source ≠ target)
3. A request is sent to the MyMemory API with the text and language pair
4. The translated text is received and rendered on screen
5. User can copy the result or trigger text-to-speech playback

---

## Setup & Run Locally

```bash
git clone https://github.com/zakasaleem35-jpg/CodeAlpha_LanguageTranslator.git
cd CodeAlpha_LanguageTranslator
npm install
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## Project Structure

| File | Description |
|---|---|
| `src/App.jsx` | Main component — translation logic, state management, and UI |
| `src/App.css` | Styling |
| `src/languages.js` | List of supported languages and codes |
| `src/main.jsx` | React entry point |
| `package.json` | Dependencies and scripts |

---

## Task Requirements Checklist

| Requirement | Status |
|---|---|
| UI for text input + source/target language selection | ✅ |
| Translation API integration | ✅ (MyMemory API) |
| Send text and receive translated response | ✅ |
| Display translated text clearly | ✅ |
| Optional: copy button | ✅ |
| Optional: text-to-speech | ✅ |

---

## Author

**Zaka Saleem** — [@zakasaleem35-jpg](https://github.com/zakasaleem35-jpg)

Built as part of the CodeAlpha Artificial Intelligence internship program (Batch: August 2026).
