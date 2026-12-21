"use client";

import { useEffect, useRef } from "react";
import type { OilPlan } from "@/lib/quiz/fzPlans";
import styles from "./cart-drawer.module.css";

export type CartCard = { plan: OilPlan; label: string; total: number; perBottle: number; was: number };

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
  onCheckout: () => void;
};

const TRUST = ["American Owned", "Batch tested", "90-day guarantee"];

export function CartDrawer({ open, inCart, card, upgrade, image, name, onClose, onRemove, onSwitch, onCheckout }: Props) {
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
              <div className={styles.ship}>Free shipping on your order</div>

              <div className={styles.cadence}><span>Delivered every 4 weeks</span></div>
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

              {upgrade && (
                <div className={styles.boost}>
                  <h3>Get more for less</h3>
                  <p>The 3 month supply is ${upgrade.perBottle} a bottle, ${upgrade.total} in total.</p>
                  <button type="button" className={styles.switch} onClick={() => onSwitch(upgrade.plan)}>Switch to 3 month supply</button>
                </div>
              )}

              <dl className={styles.sum}>
                <div><dt>Subtotal</dt><dd>${card.was}</dd></div>
                <div><dt>You save</dt><dd className={styles.save}>${card.was - card.total}</dd></div>
                <div><dt>Shipping</dt><dd className={styles.save}>Free</dd></div>
                <div><dt>Taxes</dt><dd>Calculated at checkout</dd></div>
              </dl>
            </div>

            <div className={styles.foot}>
              <div className={styles.total}>
                <span>Total</span>
                <span><s>${card.was}</s> <b>${card.total}</b></span>
              </div>
              <button type="button" className={styles.checkout} onClick={onCheckout}>Secure checkout</button>
              <ul className={styles.trust}>
                {TRUST.map((t) => <li key={t}>{t}</li>)}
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
