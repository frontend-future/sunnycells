import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/core/Icon";
import { ANSWER, DISCLAIMER, GUIDE, HERO, LIST, OFFER, RANKING, TOP } from "@/lib/content/itch-top-5";
import base from "./itch-5-reasons-w.module.css";
import s from "./itch-top-5.module.css";

function Points({ title, points, kind }: { title: string; points: string[][]; kind: "good" | "bad" }) {
  return (
    <div className={`${s.guide} ${kind === "good" ? s.good : s.bad}`}>
      <h3 className={s.guideTitle}>{title}</h3>
      {points.map(([lead, body]) => (
        <p key={lead} className={base.body}><strong>{lead}.</strong> {body}</p>
      ))}
    </div>
  );
}

export function ItchTop5() {
  const [first, ...rest] = LIST.items;
  const card = (it: (typeof LIST.items)[number]) => (
    <article key={it.rank} className={s.card} aria-labelledby={`o${it.rank}`}>
      <h3 id={`o${it.rank}`} className={s.cardTitle}>
        <span className={base.num}>{it.rank}</span>
        <span>{it.name}</span>
      </h3>
      <p className={s.tagline}>{it.tagline}</p>
      <p className={base.body}>{it.body}</p>
      <div className={s.lists}>
        <ul className={s.pros} aria-label="Pros">
          {it.pros.map((p) => <li key={p}><Icon name="check" size={18} strokeWidth={3} /><span>{p}</span></li>)}
        </ul>
        <ul className={s.cons} aria-label="Cons">
          {it.cons.map((p) => <li key={p}><Icon name="x" size={18} strokeWidth={3} /><span>{p}</span></li>)}
        </ul>
      </div>
      <p className={base.body}><strong>Our take:</strong> {it.verdict}</p>
      {it.rank === 1 ? <Link href={OFFER.href} className={base.cta}>{OFFER.cta}</Link> : null}
    </article>
  );

  return (
    <div className={base.page}>
      <header className={s.top}>
        <p className={s.brand}>Friday Zoomies</p>
        <a href="#disclaimer" className={s.disclaimerLink}>{TOP.disclaimerLink}</a>
      </header>

      <section className={base.band}>
        <div className={`${base.wrap} ${s.head}`}>
          <p className={s.label}>{TOP.label}</p>
          <h1 className={base.h1}>{HERO.title}</h1>
          <p className={s.intro}>{HERO.intro}</p>
          <div className={base.byline}>
            <span className={base.authorRing}>
              <Image src={HERO.authorImage} alt={HERO.author} width={86} height={86} className={base.authorImg} />
            </span>
            <div className={base.authorText}>
              <p className={base.authorName}>By <strong>{HERO.author}</strong></p>
              <p className={base.updated}>{HERO.updated}</p>
            </div>
          </div>
          <Image src={HERO.image} alt={HERO.alt} width={1000} height={1000} priority className={s.heroImg} />
          {HERO.paragraphs.map((p) => <p key={p} className={base.body}>{p}</p>)}
        </div>
      </section>

      <section className={`${base.band} ${base.alt}`} aria-labelledby="how">
        <div className={`${base.wrap} ${s.stack}`}>
          <h2 id="how" className={base.h2}>{RANKING.title}</h2>
          <p className={base.body}>{RANKING.lead}</p>
          <ol className={s.criteria}>
            {RANKING.criteria.map(([q, a]) => (
              <li key={q}><strong>{q}</strong> <span>{a}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className={base.band} aria-labelledby="top5">
        <div className={`${base.wrap} ${s.stack}`}>
          <h2 id="top5" className={base.h2}>{LIST.title}</h2>
          {card(first)}
          {rest.map(card)}
        </div>
      </section>

      <section className={`${base.band} ${base.alt}`} aria-labelledby="guide">
        <div className={`${base.wrap} ${s.stack}`}>
          <h2 id="guide" className={base.h2}>{GUIDE.title}</h2>
          <Points kind="good" title={GUIDE.look.title} points={GUIDE.look.points} />
          <Points kind="bad" title={GUIDE.avoid.title} points={GUIDE.avoid.points} />
        </div>
      </section>

      <section className={base.band} aria-labelledby="answer">
        <div className={`${base.wrap} ${s.stack}`}>
          <h2 id="answer" className={base.h2}>{ANSWER.title}</h2>
          {ANSWER.body.map((p) => <p key={p} className={base.body}>{p}</p>)}
        </div>
      </section>

      <section className={`${base.band} ${base.dark}`} aria-labelledby="offer-title" id="offer">
        <div className={base.wrap}>
          <article className={base.offer}>
            <p className={base.offerTag}>{OFFER.tag}</p>
            <div className={base.offerBody}>
              <Image src={OFFER.image} alt={OFFER.alt} width={600} height={600} className={base.offerImg} />
              <div className={base.offerCopy}>
                <h2 id="offer-title" className={base.offerTitle}>{OFFER.title}</h2>
                <ul className={base.bullets}>
                  {OFFER.bullets.map((b) => (
                    <li key={b}>
                      <span className={base.tick} aria-hidden="true"><Icon name="check" size={13} strokeWidth={3.5} /></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link href={OFFER.href} className={base.cta}>{OFFER.cta}</Link>
                <ul className={base.trust}>
                  {OFFER.trust.map((t) => (
                    <li key={t}><Icon name="check" size={18} strokeWidth={2.5} /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <footer id="disclaimer" className={`${base.band} ${base.dark} ${base.foot}`}>
        <div className={base.wrap}>
          <p className={base.legal}>{DISCLAIMER}</p>
        </div>
      </footer>

      <div className={base.sticky}>
        <p className={base.stickyCopy}>
          <span className={base.stickyHead}>{OFFER.stickyHead}</span>
          <span className={base.stickySub}>{OFFER.stickySub}</span>
        </p>
        <Link href={OFFER.href} className={base.stickyCta}>{OFFER.stickyCta}</Link>
      </div>
    </div>
  );
}
