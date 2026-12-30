import Image from "next/image";
import { ANSWER, DISCLAIMER, DISCLAIMERS_MODAL, GUIDE, HERO, LIST, OFFER, RANKING, SPECIAL, TOP, WHY } from "@/lib/content/itch-top-5";
import s from "./itch-top-5.module.css";

const Check = () => (
  <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14C649" /><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross = () => (
  <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#D0021B" /><path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg>
);

export function ItchTop5() {
  return (
    <main className={s.page}>
      <header className={s.top}>
        <Image src="/quiz/fridayzoomies/dwr-logo.png" alt="Dog Wellness Reviews" width={1210} height={150} className={s.logo} priority />
        <button type="button" popoverTarget="disclaimers" className={s.discl}>{TOP.disclaimerLink}</button>
        <div id="disclaimers" popover="auto" className={s.modal}>
          <button type="button" popoverTarget="disclaimers" popoverTargetAction="hide" className={s.close} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#000" stroke="#fff" strokeWidth="1.5" /><path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
          <h2 className={s.modalH}>Disclaimers</h2>
          <div className={s.modalBody}>{DISCLAIMERS_MODAL.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </header>

      <div className={s.col}>
        <h1 className={s.h1}>{HERO.title}</h1>
        <p className={s.intro}><em>{HERO.intro}</em></p>

        <div className={s.by}>
          <Image src={HERO.authorImage} alt={HERO.author} width={60} height={60} className={s.avatar} />
          <p className={s.byText}>Written by <strong>{HERO.author}</strong> on {HERO.updated.replace("Updated ", "")}<br /><em>{HERO.authorTitle}</em></p>
        </div>

        <Image src={HERO.image} alt={HERO.alt} width={1021} height={322} priority className={s.hero} />
        {HERO.paragraphs.map((p) => (
          <p key={p} className={s.p} style={{ whiteSpace: "pre-line" }}>
            {p.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
          </p>
        ))}

        <hr className={s.rule} />
        <h2 className={s.h2}>{RANKING.title}</h2>
        <p className={s.p}><strong>{RANKING.lead}</strong></p>
        {RANKING.criteria.map(([q, a]) => (
          <p key={q} className={s.p}><strong>{q}</strong><br />{a}</p>
        ))}

        <hr className={s.rule} />
        <h2 className={`${s.h2} ${s.big}`}>{LIST.title}</h2>

        {LIST.items.map((it) => (
          <section key={it.rank} className={s.grey}>
            <div className={s.head}>
              <div>
                <p className={s.rank}>
                  {it.rank === 1 ? <>#1: <a href={OFFER.visitHref} className={s.rankLink}>{it.name}</a></> : <>#{it.rank}: {it.name}</>}
                </p>
                <p className={s.sub}>({it.tagline})</p>
              </div>
            </div>

                        <div className={`${s.score} ${it.rank === 1 ? s.winner : ""}`}>
              <div className={s.tile}><Image src={it.image} alt={it.imageAlt} width={240} height={240} className={s.prodImg} /></div>
              <div className={s.tile}><p className={s.tileLabel}>Overall Grade</p><p className={s.grade}>{it.card.grade}</p></div>
              <div className={s.tile}>
                <p className={s.tileLabel}>Rating</p>
                <p className={s.num}>{it.card.score}/10</p>
                <p className={s.stars} role="img" aria-label={`${it.card.stars} out of 5 stars`}>
                  {"★".repeat(it.card.stars)}<span>{"★".repeat(5 - it.card.stars)}</span>
                </p>
              </div>
            </div>

            <div className={s.white}>
              <p className={s.p} style={{ whiteSpace: "pre-line" }}>{it.body}</p>
              {it.rank === 1 ? (
                <>
                  <p className={s.offerLine}><strong><em>{OFFER.readerLine}</em></strong></p>
                  <a className={s.btn} href={OFFER.visitHref}>VISIT SITE</a>
                </>
              ) : null}

              {"why" in it && it.why ? (
                <>
                  <p className={s.pc}>Why It’s #1</p>
                  {it.why.map(([a, b]) => <p key={a} className={s.p}><strong>{a}</strong><br />{b}</p>)}
                </>
              ) : null}

              {"ratings" in it && it.ratings ? (
                <div className={s.rate}>
                  {it.ratings.map(([label, v]) => (
                    <div key={label} className={s.rateRow}>
                      <span className={s.rateLabel}>{label}</span>
                      <span className={s.rateTrack}><span className={s.rateFill} style={{ width: `${(v as number) * 10}%` }} /></span>
                      <span className={s.rateVal}>{(v as number).toFixed(1)}/10</span>
                    </div>
                  ))}
                </div>
              ) : null}

              <p className={s.pc} style={{ color: "#14C649" }}>PROS</p>
              {it.pros.map((x) => <p key={x} className={s.row}><Check /><span>{x}</span></p>)}
              <p className={s.pc} style={{ color: "#D0021B" }}>CONS</p>
              {it.cons.map((x) => <p key={x} className={s.row}><Cross /><span>{x}</span></p>)}

              {"experience" in it ? <p className={s.p} style={{ marginTop: 30 }}><strong>Our Experience:</strong> {it.experience}</p> : null}
              <p className={s.p} style={{ marginTop: 30 }}><strong>{"experience" in it ? "Bottom Line:" : "Verdict:"}</strong> {it.verdict}</p>
              {it.rank === 1 ? (
                <>
                  <p className={s.offerLine}><strong><em>{OFFER.closingLine}</em></strong></p>
                  <a className={s.btn} href={OFFER.visitHref}>VISIT SITE</a>
                </>
              ) : null}
            </div>
          </section>
        ))}

        <h2 className={s.h2} style={{ marginTop: 30 }}>{WHY.title}</h2>
        <p className={s.p}>{WHY.lead}</p>
        {WHY.points.map(([a, b]) => <p key={a} className={s.p}><strong>{a}</strong><br />{b}</p>)}

        <h2 className={s.h2} style={{ marginTop: 30 }}>{GUIDE.title}</h2>
        <div className={s.green}>
          <h3 className={s.h3}>{GUIDE.look.title}</h3>
          {GUIDE.look.points.map(([a, b]) => <p key={a} className={s.p}><strong>{a}</strong><br />{b}</p>)}
        </div>
        <div className={s.red}>
          <h3 className={s.h3}>{GUIDE.avoid.title}</h3>
          {GUIDE.avoid.points.map(([a, b]) => <p key={a} className={s.p}><strong>{a}</strong><br />{b}</p>)}
        </div>

        <h2 className={s.h2b}>{ANSWER.title}</h2>
        {ANSWER.body.map((p) => <p key={p} className={s.p} style={{ whiteSpace: "pre-line" }}>{p}</p>)}

        <h2 className={s.h2}>{SPECIAL.title}</h2>
        <p className={s.p}>{SPECIAL.lead}</p>
        <p className={s.p} style={{ whiteSpace: "pre-line" }}>{SPECIAL.perks.join("\n")}</p>
        <p className={s.p}>{SPECIAL.close}</p>

        <div className={s.dash}>
          <Image src="/quiz/fridayzoomies/oil-bottle-tripure.webp" alt="Friday Zoomies TriPure Omega-3 Oil bottle" width={241} height={241} sizes="241px" className={s.dashImg} />
          <div>
            <p className={s.dashTitle}>Our Top Pick: {OFFER.title}</p>
            {OFFER.bullets.map((x) => <p key={x} className={s.row}><Check /><span>{x}</span></p>)}
            <a className={s.btn2} href={OFFER.href}>{OFFER.cta}</a>
          </div>
        </div>
      </div>

      <footer className={s.foot}>
        <Image src="/quiz/fridayzoomies/dwr-logo.png" alt="Dog Wellness Reviews" width={1210} height={150} className={s.footLogo} />
        <p>{DISCLAIMER}</p>
        <button type="button" popoverTarget="disclaimers" className={s.footLink}>See Additional Information</button>
      </footer>
    </main>
  );
}
