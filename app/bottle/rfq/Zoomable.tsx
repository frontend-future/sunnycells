"use client";
import Image from "next/image";
import { useRef } from "react";
import b from "./bottle.module.css";

export default function Zoomable({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <figure className={b.fig}>
      <button type="button" className={b.thumb} onClick={() => ref.current?.showModal()} aria-label={`Enlarge: ${caption}`}>
        <Image src={src} alt={alt} width={1055} height={1024} className={b.img} sizes="200px" />
        <span className={b.lens} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b1f3a" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /><path d="M10.5 8v5M8 10.5h5" />
          </svg>
        </span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={ref} className={b.dialog} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <button type="button" className={b.close} onClick={() => ref.current?.close()} aria-label="Close">Close</button>
        <Image src={src} alt={alt} width={1055} height={1024} className={b.big} sizes="90vw" />
      </dialog>
    </figure>
  );
}
