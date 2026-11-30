"use client";

import { useEffect, useState } from "react";
import { phrases } from "../data/phrases";

export default function TranslatorWidget() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % phrases.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const goNext = () => {
    setAutoPlay(false);
    setCurrent((c) => (c + 1) % phrases.length);
  };

  const goPrev = () => {
    setAutoPlay(false);
    setCurrent((c) => (c - 1 + phrases.length) % phrases.length);
  };

  return (
    <div className="translator">
      <span className="eyebrow on-dusk">Preizkusi prevod</span>
      <div className="translator-phrase">{phrases[current].quote}</div>
      <div className="translator-divider"></div>
      <div className="translator-label">Kaj se dogaja v ozadju</div>
      <div className="translator-meaning">{phrases[current].meaning}</div>
      <div className="translator-controls">
        <div className="translator-dots">
          {phrases.map((_, i) => (
            <div key={i} className={`dot${i === current ? " active" : ""}`} />
          ))}
        </div>
        <div className="translator-arrows">
          <button className="translate-btn" aria-label="Prejšnji prevod" onClick={goPrev}>
            ←
          </button>
          <button className="translate-btn" aria-label="Naslednji prevod" onClick={goNext}>
            →
          </button>
        </div>
      </div>
      <a className="btn-primary translator-cta" href="#vprasaj">
        Vstopi v prevajalnik
      </a>
    </div>
  );
}
