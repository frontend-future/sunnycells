"use client";

import { useEffect } from "react";

/* Tells the site which answer button was clicked in a check-in email (the link carries ?e=their address&r=which answer).
   It runs in the browser, so a mail scanner that only fetches the page does not set off an alert. The address
   is removed from the URL once it is sent. */
export function CheckinPing() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const email = url.searchParams.get("e");
    const reply = url.searchParams.get("r");
    if (!email) return;
    url.searchParams.delete("e");
    url.searchParams.delete("r");
    window.history.replaceState(null, "", url.pathname + url.search);
    fetch("/api/notify-checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, reply }),
      keepalive: true,
    }).catch(() => {});
  }, []);
  return null;
}
