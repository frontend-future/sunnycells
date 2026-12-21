"use client";

import { useEffect, useRef } from "react";
import type { OilPlan } from "@/lib/quiz/fzPlans";
import styles from "./cart-drawer.module.css";

export type CartCard = { plan: OilPlan; label: string; total: number; perBottle: number; was: number; bottles: number; recur: number; weeks: number };

type Props = {
  open: boolean;
  inCart: boolean;
  card: CartCard;
  upgrade: CartCard | null; // the bigger plan, offered while the 1 month plan is in the cart
  image: string;
  name: string;
  onClose: () => void;
  onRemove: () => void;
  onSwitch: (plan: OilPlan) => void;
  minPlan: OilPlan; // smaller plan, reached with the - button
  maxPlan: OilPlan; // bigger plan, reached with the + button
  onCheckout: () => void;
};

const ICON = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const SH = 26 / 1.9 / 13; // stripe height on a 26 wide flag
const FLAG = () => (
  <svg width={22} height={22} viewBox="0 0 26 26" aria-hidden>
    <g transform={`translate(0 ${(26 - SH * 13) / 2})`}>
      <rect width={26} height={SH * 13} fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={i * SH} width={26} height={SH} fill="#B22234" />)}
      <rect width={10.4} height={SH * 7} fill="#3C3B6E" />
      {[0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => <circle key={`${r}${c}`} cx={1.9 + c * 2.2 + (r % 2) * 0} cy={1.2 + r * 2.2} r={0.55} fill="#fff" />))}
      <rect width={26} height={SH * 13} fill="none" stroke="rgba(0,0,0,.25)" strokeWidth={0.5} />
    </g>
  </svg>
);
const TRUST: [string, React.ReactNode][] = [
  ["American Owned", <FLAG key="a" />],
  ["Batch tested", <svg key="b" {...ICON}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 14h9" /></svg>],
  ["90-day guarantee", <svg key="c" {...ICON}><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>],
];

export function CartDrawer({ open, inCart, card, upgrade, image, name, onClose, onRemove, onSwitch, minPlan, maxPlan, onCheckout }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  /* Esc closes, the page behind stops scrolling while the drawer is open, focus lands on Close. */
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div className={open ? styles.rootOpen : styles.root} aria-hidden={!open}>
      <div className={styles.overlay} onClick={onClose} />
      <aside className={styles.panel} role="dialog" aria-modal="true" aria-label="Your cart">
        <div className={styles.head}>
          <h2>Your cart ({inCart ? 1 : 0})</h2>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close cart">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>
          </button>
        </div>

        {inCart ? (
          <>
            <div className={styles.body}>
              <div className={styles.ship}>
                <p>Congrats! You&apos;ve unlocked <b>FREE SHIPPING!</b></p>
                <div className={styles.bar}><i /></div>
              </div>
              <div className={styles.auto}>Limited Time Discount Auto-Applied</div>

              <div className={styles.cadence}><span>Every {card.weeks === 4 ? "Four" : card.weeks} Weeks</span></div>
              <div className={styles.item}>
                <img src={image} alt="" />
                <div className={styles.info}>
                  <div className={styles.itemTop}>
                    <h3>{name}</h3>
                    <button type="button" className={styles.remove} onClick={onRemove} aria-label="Remove from cart">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></svg>
                    </button>
                  </div>
                  <p className={styles.plan}>{card.label}</p>
                  <p className={styles.price}><b>${card.total}</b> <s>${card.was}</s></p>
                </div>
              </div>
              <div className={styles.controls}>
                <div className={styles.qty}>
                  <button type="button" onClick={() => onSwitch(minPlan)} disabled={card.plan === minPlan} aria-label="Fewer bottles">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14" /></svg>
                  </button>
                  <span aria-live="polite">{card.bottles}</span>
                  <button type="button" onClick={() => onSwitch(maxPlan)} disabled={card.plan === maxPlan} aria-label="More bottles">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </button>
                </div>
                <span className={styles.coupon}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.4" fill="#fff" /></svg>
                  Christmas deal applied
                </span>
              </div>

              {upgrade && (
                <div className={styles.boost}>
                  <span className={styles.boostTag}>Save ${upgrade.was - upgrade.total}</span>
                  <h3>Get more for less</h3>
                  <p>Get <b>3 bottles for ${upgrade.total}</b> <s>${upgrade.was}</s>, about ${upgrade.perBottle} a bottle.</p>
                  <button type="button" className={styles.switch} onClick={() => onSwitch(upgrade.plan)}>Switch to 3 month supply</button>
                </div>
              )}

              <section className={styles.sumWrap}>
                <h3>Order summary</h3>
                <dl className={styles.sum}>
                  <div><dt>Subtotal</dt><dd>${card.was}</dd></div>
                  <div><dt>Discount</dt><dd className={styles.save}>-${card.was - card.total}</dd></div>
                  <div className={styles.tagRow}>
                    <span className={styles.coupon2}>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.4" fill="#E3F0FB" /></svg>
                      Saving with auto-delivery
                    </span>
                  </div>
                  <div><dt>Shipping</dt><dd className={styles.save}>Free</dd></div>
                  <div><dt>Taxes</dt><dd>Calculated at checkout</dd></div>
                </dl>
              </section>
            </div>

            <div className={styles.foot}>
              <div className={styles.total}>
                <span>Total</span>
                <span className={styles.totalR}>
                  <span className={styles.pill}>Save ${card.was - card.total}</span>
                  <s>${card.was}</s> <b>${card.total}</b>
                </span>
              </div>
              <p className={styles.renew}>Then ${card.recur} every {card.weeks} weeks, shipping included.</p>
              <button type="button" className={styles.checkout} onClick={onCheckout}>
                Secure Checkout
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              </button>
              <ul className={styles.trust}>
                {TRUST.map(([t, icon]) => <li key={t}>{icon}<span>{t}</span></li>)}
              </ul>
            </div>
          </>
        ) : (
          <div className={styles.empty}>
            <p>Your cart is empty.</p>
            <button type="button" className={styles.checkout} onClick={onClose}>Keep shopping</button>
          </div>
        )}
      </aside>
    </div>
  );
}
