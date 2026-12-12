import s from "./thanks.module.css";

/* Real text, not an image: the buyers are 65+ and a graphic shrinks to unreadable on a phone.
   Copy and photos come from the itch welcome card insert (itch-front-final). */
const DIR = "/quiz/fridayzoomies/thanks";

const DAYS = [
  { day: "Day 1", img: "day-1", on: true, head: "Start the routine.", body: <>Pour onto your dog&apos;s food once a day. Omega-3 levels begin rising <b>within the first week</b>.<sup>1</sup></> },
  { day: "Day 30", img: "day-30", head: "Changes begin.", body: <>Skin starts calming as omega-3s build up. Some dogs feel <b>relief in just 1 to 3 weeks</b>.<sup>2</sup></> },
  { day: "Day 60", img: "day-60", head: "Real relief.", body: <>In studies, dogs had <b>49% fewer skin flare-ups</b> and <b>46% less itching</b>.<sup>3</sup></> },
  { day: "Day 90", img: "day-90", head: "This is where it really shows.", body: <>Omega-3s delivered <b>6x the improvement vs. placebo at 12 weeks</b>.<sup>4</sup></> },
];
const ASPIRATIONS = ["Less scratching", "Fewer flare-ups", "Softer, glossier coat"];

export function First90() {
  return (
    <section className={s.f90} aria-labelledby="first-90-title">
      <h2 id="first-90-title" className={s.f90Title}>Your first 12 weeks</h2>
      <ol className={s.f90List}>
        {DAYS.map((d) => (
          <li className={s.f90Item} key={d.day}>
            <span className={`${s.f90Dot} ${d.on ? s.f90DotOn : ""}`} aria-hidden="true">✓</span>
            <div className={s.f90Head}>
              <div>
                <span className={`${s.f90Pill} ${d.on ? s.f90PillBlue : ""}`}>{d.day}</span>
                <h3 className={s.f90H}>{d.head}</h3>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${DIR}/${d.img}.webp`} width={96} height={96} alt="" />
            </div>
            <p className={s.f90P}>{d.body}</p>
          </li>
        ))}
      </ol>
      <p className={s.f90Note}>
        <b>Start with half for 7 days.</b> Give half a dose with food for 7 days, then the full dose from day 8. Softer stools or fishy
        breath can happen early on and usually settle within a few days. If loose stools continue, go back to half a dose for a few more
        days. If they still don&apos;t settle, check with your vet.
      </p>
      <p className={s.f90P}><b>What to look for</b></p>
      <ul className={s.f90Aims}>
        {ASPIRATIONS.map((a) => <li key={a}>{a}</li>)}
      </ul>
      <p className={s.f90Note}>
        <b>Keep going:</b> in one study, 80% of dogs lost the progress they had made when omega-3s were taken away.<sup>5</sup>
      </p>
      <p className={s.f90Foot}>
        <sup>1</sup> Stoeckel et al., Acta Vet Scand, 2011. <sup>2</sup> Scott et al., Can J Vet Res, 1997. <sup>3</sup> de Santiago et al.,
        BMC Vet Res, 2021. Omega-3-enriched diet, dogs with allergic skin; vet-scored skin lesions and owner-scored itch at 60 days.{" "}
        <sup>4</sup> Müller et al., Vet J, 2016. Dogs with allergic skin; reduction in medication needed vs. placebo over 12 weeks.{" "}
        <sup>5</sup> Bond &amp; Lloyd, Vet Rec, 1992.
      </p>
    </section>
  );
}
