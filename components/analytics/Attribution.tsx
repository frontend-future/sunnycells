"use client";

import { useEffect } from "react";
import { FIRST_TOUCH, LAST_TOUCH, MAX_AGE_SECONDS, makeTouch } from "@/lib/attribution";

/* Writes the first-touch and last-touch cookies that lib/attribution.ts reads on the server.
   First touch is set once, on whatever page started the journey, so the lander is known even
   when the click carried no UTMs. Last touch moves only when a click arrives with UTMs, an ad
   id or fbclid. Runs on every page load, and never throws: storage can be blocked. */
function hasCookie(name: string) {
  return document.cookie.split("; ").some((c) => c.startsWith(`${name}=`));
}

function setCookie(name: string, value: unknown) {
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax`;
}

export function Attribution() {
  useEffect(() => {
    try {
      const touch = makeTouch(window.location.search, window.location.pathname, document.referrer, window.location.hostname);
      if (!hasCookie(FIRST_TOUCH)) setCookie(FIRST_TOUCH, touch);
      if (Object.keys(touch.p).length) setCookie(LAST_TOUCH, touch);
    } catch {
      /* Blocked cookies: attribution is lost for this visitor, nothing else changes. */
    }
  }, []);
  return null;
}
