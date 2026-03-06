"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { generateScatLine } from "@/lib/scat";
import { playScatBurst, playWobbleHorn, playYodelRise } from "@/lib/sfx";

type ScatEntry = {
  id: number;
  line: string;
};

const equalizerBars = Array.from({ length: 14 }, (_, i) => i);

export default function Home() {
  const [silliness, setSilliness] = useState(7);
  const [turboYodel, setTurboYodel] = useState(true);
  const [autoScat, setAutoScat] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [currentLine, setCurrentLine] = useState("Press \"Scat Me\" to summon musical nonsense.");
  const [history, setHistory] = useState<ScatEntry[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);

  const hypeTitle = useMemo(() => {
    if (silliness >= 9) {
      return "Reality Is Optional";
    }
    if (silliness >= 6) {
      return "Certified Gobbledygook";
    }
    return "Gentle Goof Mode";
  }, [silliness]);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined" || !("AudioContext" in window)) {
      return null;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new window.AudioContext();
    }

    if (audioContextRef.current.state === "suspended") {
      void audioContextRef.current.resume();
    }

    return audioContextRef.current;
  }, []);

  const playLineSfx = useCallback(
    (withYodel: boolean) => {
      if (!soundOn) {
        return;
      }

      const ctx = getAudioContext();
      if (!ctx) {
        return;
      }

      playScatBurst(ctx);
      if (withYodel) {
        playYodelRise(ctx);
      }
    },
    [getAudioContext, soundOn]
  );

  const playHorn = useCallback(() => {
    if (!soundOn) {
      return;
    }

    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    playWobbleHorn(ctx);
  }, [getAudioContext, soundOn]);

  const addScatLine = useCallback(() => {
    const line = generateScatLine({ silliness, turboYodel });
    setCurrentLine(line);
    setHistory((prev) => [{ id: Date.now(), line }, ...prev].slice(0, 8));
    playLineSfx(turboYodel);
  }, [playLineSfx, silliness, turboYodel]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        void audioContextRef.current.close();
      }
    };
  }, []);

  const singCurrentLine = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    playHorn();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentLine);
    utterance.rate = 1.05;
    utterance.pitch = 1.4;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!autoScat) {
      return;
    }

    const timer = window.setInterval(() => {
      addScatLine();
    }, 1700);

    return () => window.clearInterval(timer);
  }, [addScatLine, autoScat]);

  return (
    <main className="page-shell">
      <div className="blob blob-left" />
      <div className="blob blob-right" />

      <section className="hero-card">
        <p className="stamp">SILLY TRANSMISSION LIVE</p>
        <h1>Scatman Silly Machine</h1>
        <p className="subtitle">{hypeTitle}</p>

        <div className="equalizer" aria-hidden>
          {equalizerBars.map((bar) => (
            <span key={bar} style={{ animationDelay: `${bar * 0.08}s` }} />
          ))}
        </div>

        <div className="line-box" role="status" aria-live="polite">
          {currentLine}
        </div>

        <div className="controls">
          <button className="btn primary" onClick={addScatLine}>
            Scat Me
          </button>
          <button className="btn" onClick={singCurrentLine}>
            Sing It
          </button>
          <button className="btn" onClick={playHorn}>
            Wobble Horn
          </button>
          <button
            className={`btn ${autoScat ? "active" : ""}`}
            onClick={() => setAutoScat((prev) => !prev)}
          >
            {autoScat ? "Stop Auto-Scat" : "Start Auto-Scat"}
          </button>
          <button className={`btn ${soundOn ? "active" : ""}`} onClick={() => setSoundOn((prev) => !prev)}>
            {soundOn ? "Sound FX On" : "Sound FX Off"}
          </button>
        </div>

        <div className="sliders">
          <label htmlFor="silliness">Silliness Level: {silliness}/10</label>
          <input
            id="silliness"
            type="range"
            min={1}
            max={10}
            value={silliness}
            onChange={(e) => setSilliness(Number(e.target.value))}
          />

          <label className="toggle">
            <input
              type="checkbox"
              checked={turboYodel}
              onChange={(e) => setTurboYodel(e.target.checked)}
            />
            Turbo Yodel Mode
          </label>
        </div>
      </section>

      <section className="history-card">
        <h2>Recent Splat-Scats</h2>
        {history.length === 0 ? (
          <p className="placeholder">No chaotic lines yet. Push the button and let the nonsense begin.</p>
        ) : (
          <ul>
            {history.map((entry) => (
              <li key={entry.id}>{entry.line}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
