"use client";

import { useEffect, useState } from "react";
import styles from "./ScrollHint.module.css";

/* A small floating arrow, bottom right, that tells people the page continues. It drifts slowly,
   goes away once they have scrolled, and a tap scrolls down about a screen. Drop it into any
   long standalone page. */
export function ScrollHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 120;
      setShow(scrollable && window.scrollY < 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      className={`${styles.hint} ${show ? styles.on : ""}`}
      aria-label="Scroll down"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path d="M6 9l6 6 6-6" fill="none" stroke="#14213D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
