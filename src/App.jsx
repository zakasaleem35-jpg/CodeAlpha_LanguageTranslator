import { useState } from "react";
import { LANGUAGES } from "./languages";
import "./App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ur");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    setError("");
    setCopied(false);

    if (!inputText.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    if (sourceLang === targetLang) {
      setError("Source and target languages must be different.");
      return;
    }

    setLoading(true);
    setTranslatedText("");

    try {
      const langPair = `${sourceLang}|${targetLang}`;
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        inputText
      )}&langpair=${langPair}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Translation service unavailable. Try again.");
      }

      const data = await response.json();

      if (data.responseStatus !== 200 || !data.responseData) {
        throw new Error("Translation failed. Please try again.");
      }

      setTranslatedText(data.responseData.translatedText);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!translatedText) return;
    try {
      await navigator.clipboard.writeText(translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy text.");
    }
  };

  const handleSpeak = () => {
    if (!translatedText) return;
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = targetLang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText("");
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Language Translator</h1>
        <p className="subtitle">CodeAlpha AI Internship — Task 1</p>

        <div className="lang-row">
          <select
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>

          <button
            className="swap-btn"
            onClick={swapLanguages}
            title="Swap languages"
          >
            ⇄
          </button>

          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <textarea
          className="text-box"
          placeholder="Enter text to translate..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
        />

        <button
          className="translate-btn"
          onClick={handleTranslate}
          disabled={loading}
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {error && <p className="error">{error}</p>}

        {translatedText && (
          <div className="result-box">
            <p className="result-text">{translatedText}</p>
            <div className="result-actions">
              <button onClick={handleCopy}>
                {copied ? "Copied!" : "Copy"}
              </button>
              <button onClick={handleSpeak}>🔊 Speak</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
