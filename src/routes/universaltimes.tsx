import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { UtClock } from "@/components/ut-clock";
import {
  CAL,
  DUR_UNITS,
  HOLIDAYS,
  UT_DAY_NAMES,
  dayOfYear,
  daysInWeek,
  daysInYear,
  durationNow,
  formatQuant,
  formatSpan,
  orbitMarksForYear,
  pad2,
  quantsSinceBB,
  solarLat,
  unitSeconds,
  utDate,
  weeksInYear,
} from "@/lib/timekeeping";

export const Route = createFileRoute("/universaltimes")({ head: () => ({
    meta: [
      { title: "Universal Times — Extropy Engine" },
      { name: "description", content: "Universal Times, the Extropy Engine's own paper: issues and records from the network, set like a newspaper because the record is the product." },
    ],
  }),
  component: UniversalTimes });

function UniversalTimes() {
  const [calWeek, setCalWeek] = useState(() =>
    utDate(dayOfYear(new Date()), new Date().getFullYear()).week,
  );
  const [today, setToday] = useState(() => {
    const n = new Date();
    return utDate(dayOfYear(n), n.getFullYear());
  });
  const year = new Date().getFullYear();
  const digits = useRef<Record<string, HTMLSpanElement | null>>({});
  const quantRef = useRef<HTMLSpanElement>(null);
  const stampRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const frame = () => {
      const now = new Date();
      const lat = solarLat(now);
      const dur = durationNow(now);
      if (stampRef.current) stampRef.current.textContent = lat.stamp;
      const set = (key: string, text: string) => {
        const el = digits.current[key];
        if (el && el.textContent !== text) el.textContent = text;
      };
      set("Loop", String(lat.loop));
      set("Arc", pad2(lat.arc));
      set("Tick", pad2(lat.tick));
      for (const u of dur) set(u.name, u.name === "Eon" ? String(u.value) : pad2(u.value % 100));
      if (quantRef.current) quantRef.current.textContent = `Q: ${formatQuant(quantsSinceBB(now))}`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const id = window.setInterval(() => {
      const n = new Date();
      setToday(utDate(dayOfYear(n), n.getFullYear()));
    }, 30_000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <SiteShell>
      <main className="px-[6vw] py-14">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="mb-8 inline-block text-[11px] tracking-[0.22em] text-dim uppercase hover:text-primary"
          >
            ← Extropy Engine
          </Link>
          <h1 className="font-display text-[clamp(32px,5vw,52px)] tracking-[0.08em]">Universal Times</h1>
          <p className="mt-2 text-xs tracking-[0.2em] text-accent uppercase">v4.2 · hydrogen-anchored · three systems</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Base-10 face. Ten loops in the <em>local</em> day — this rock’s spin, cut in ten. A tick
            is 1/100 000 of that solar day, not a renamed second. Mars divides Mars. Face looks the
            same; ticks run slower. Three solar hands — Loop, Arc, Tick — tell you where you are.
            Gold pips are duration: Pulse on the outer gold ring, Tide on the inner one. Same length
            on every planet. Hours are not on this scale. SI leftover is inside the tick.
          </p>

          <UtClock />

          <section className="mt-12 grid gap-3 sm:grid-cols-3">
            <div className="border border-fg/12 px-4 py-4">
              <div className="text-[10px] tracking-[0.2em] text-dim uppercase">Where</div>
              <div className="mt-1 font-brand text-lg tabular-nums">
                <span ref={stampRef}>t:-:--:--</span>
              </div>
              <p className="mt-1 text-xs text-dim">Solar Clock. Local day coordinates.</p>
            </div>
            <div className="border border-fg/12 px-4 py-4">
              <div className="text-[10px] tracking-[0.2em] text-dim uppercase">How long</div>
              <div className="mt-1 text-sm text-fg">GQ → Eon</div>
              <p className="mt-1 text-xs text-dim">Same length on every planet.</p>
            </div>
            <div className="border border-fg/12 px-4 py-4">
              <div className="text-[10px] tracking-[0.2em] text-dim uppercase">When</div>
              <div className="mt-1 font-brand text-lg tabular-nums">
                <span ref={quantRef}>Q: —</span>
              </div>
              <p className="mt-1 text-xs text-dim">Quants since cosmological t:0.</p>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-xl tracking-[0.06em]">System 1 · Solar Clock</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">
              Answers “what time is it here?” t:L:AA:TT. Loop 0 is the start of the local day. Loop 5
              is midday. A tick is 1/100 000 of this planet’s solar day — whole globe, same length.
              It eats the SI leftover past 24 h. Not a second. Do not say “in 3 arcs” and do not say
              “it’ll take a tick.” Arcs and ticks are coordinates.
            </p>
            <ScaleRow
              tone="fg"
              keys={["Loop", "Arc", "Tick"]}
              spans={{
                Loop: "10 / local day",
                Arc: "100 / loop",
                Tick: "100 / arc · 1/100 000 of this solar day",
              }}
              register={(n, el) => {
                digits.current[n] = el;
              }}
            />
          </section>

          <section className="mt-12">
            <h2 className="font-display text-xl tracking-[0.06em]">System 2 · Universal Duration</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">
              Answers “how long?” Powers of the hydrogen-1 period, from a GQ (~0.70 s) out through
              Epoch, Era, Age, and Eon. Cascaded remainders, live. Same length on Mars. Same length
              in the Kuiper belt. Near a large gravity well the local rate shifts — asterisk the
              reading on the DAG, don’t rewrite the stick. The bars on the clock are the mouthful:
              Pulse, Wave, Tide. Count to ten. There is no calendar here. An eon does not have
              months. <span className="text-muted">Season</span> on this stick is ~81 days of
              hydrogen flips. It is not Earth’s orbit quadrant.
            </p>
            <div className="mt-5 space-y-4">
              <ScaleRow
                tone="accent"
                keys={["GQ", "Pulse", "Wave", "Tide"]}
                register={(n, el) => {
                  digits.current[n] = el;
                }}
              />
              <ScaleRow
                tone="accent"
                keys={["Spin", "Current", "Season", "Epoch"]}
                register={(n, el) => {
                  digits.current[n] = el;
                }}
              />
              <ScaleRow
                tone="dim"
                keys={["Era", "Age", "Eon"]}
                register={(n, el) => {
                  digits.current[n] = el;
                }}
              />
            </div>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-xl tracking-[0.06em]">How to say it</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Hours are a costume. They are Earth’s spin wearing a duration hat. Ask a Martian for
              “three hours” and you have already lied — their day is a different length, so their
              hour is too. A pulse is 10<sup>11</sup> hydrogen flips. That does not care which rock
              you are standing on. The solar face looks the same on every planet; the ticks run
              faster or slower with that planet’s spin. Generation on generation of both hands —
              quant and tick — until “half a tide” is as boring as “an hour.”
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim">
              Three questions. Three mouths. Mix them and you get 24, 60, and a calendar that thinks
              it is physics. Duration <em>Season</em> is hydrogen. Solar seasons are the four orbit
              marks on this star.
            </p>
            <ol className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              <li>
                <span className="text-fg">What time is it here?</span> Solar Clock.{" "}
                <span className="font-mono text-fg">t:7:42:00</span>. Casual: “seven forty-two.”
                Coordinates. A place on the face.
              </li>
              <li>
                <span className="text-fg">How long will this take?</span> Duration. “Half a tide.”
                “A spin.” A length. Same length in the Kuiper belt. You can still say tomorrow for
                the next local solar day. Don’t say hour. Don’t say it’ll take a tick.
              </li>
              <li>
                <span className="text-fg">When exactly?</span> Quant accumulator. Machines. You
                almost never say this out loud.
              </li>
            </ol>

            <div className="mt-8 overflow-x-auto border border-accent/18">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    <th className="border-b border-accent/20 px-3 py-2 font-normal">Say</th>
                    <th className="border-b border-accent/20 px-3 py-2 font-normal">Means</th>
                    <th className="border-b border-accent/20 px-3 py-2 font-normal">Old habit</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {[
                    ["Give me 3 pulses.", "~3.5 min", "“a couple minutes”"],
                    ["Half a wave.", "~6 min", "“give me five”"],
                    ["That ran 3 waves.", "~35 min", "“half an hour”"],
                    ["Half a tide.", "~1 hr", "“an hour”"],
                    ["I need a tide.", "~2 hr", "“a couple hours”"],
                    ["Back in a spin.", "~20 hr", "“tomorrow-ish”"],
                    ["2 currents.", "~16 days", "“two weeks”"],
                    ["A season.", "~81 days", "“a quarter”"],
                    ["An epoch.", "~2.2 yr", "“a couple years”"],
                  ].map(([say, means, old]) => (
                    <tr key={say}>
                      <td className="border-b border-fg/10 px-3 py-2.5 text-fg">{say}</td>
                      <td className="border-b border-fg/10 px-3 py-2.5 font-mono text-xs text-accent">
                        {means}
                      </td>
                      <td className="border-b border-fg/10 px-3 py-2.5 text-dim">{old}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              Ten of the smaller word is one of the next. Double it, triple it, say five, say half.
              There is no “minute” between pulse and wave on purpose — “4 or 5 pulses” covers five
              minutes, and the gap is 10×, not 60×. GQs are the twitch. Machines count those. You
              don’t.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim">
              Do not say “I’ll be there in 3 arcs.” Arcs are a place on the clock, like saying “I’ll
              be there in 3 o’clock.” Meeting <em>at</em> t:7:30. Arrive <em>in</em> 5 pulses. One is
              a door. The other is a walk.
            </p>
          </section>
        </div>

        <section className="mx-auto mt-14 max-w-3xl border border-fg/10 px-5 py-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-xl tracking-[0.06em]">Solar calendar</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-dim">
                This star. Weeks only. A week is 5 solar days. Week 1 through week 73. No months.
                No leap day. No week 74. 100 000 ticks already ate the fraction past 24 h SI.
                Seasons are the four orbit marks — solar position, not intercalation. 2026 is a
                pointer to the inherited revolution count so a bank still parses. DST is a political
                shift of the face; the definition follows the sun. The Engine leaks standing every
                10 days. Auto H reads 10 days of till cash. Same number. Different job.
              </p>
            </div>
            <div className="font-mono text-xs tracking-[0.12em] text-accent">
              Week {today.week} · Day {today.day}
            </div>
          </div>
          <OrbitLegend year={year} />
          <div className="mb-4 grid grid-cols-8 gap-1 sm:grid-cols-12">
            {Array.from({ length: weeksInYear(year) }, (_, i) => i + 1).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setCalWeek(w)}
                className={`px-1 py-1.5 font-mono text-[11px] ${
                  w === calWeek ? "bg-accent/15 font-bold text-accent" : "text-dim hover:text-fg"
                }`}
              >
                {w}
              </button>
            ))}
          </div>
          <CalendarGrid year={year} week={calWeek} today={today} />
        </section>

        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap gap-4 text-[11px] tracking-[0.18em] uppercase">
          <a href="/docs/Universal_Times_v4.2.pdf" className="text-primary hover:underline">
            Paper v4.2 (PDF) →
          </a>
          <a
            href="https://github.com/00ranman/xp-timekeeping"
            target="_blank"
            rel="noreferrer"
            className="text-dim hover:text-primary"
          >
            Source
          </a>
        </div>
      </main>
    </SiteShell>
  );
}

function ScaleRow({
  keys,
  tone,
  spans,
  register,
}: {
  keys: readonly string[];
  tone: "fg" | "accent" | "dim";
  spans?: Record<string, string>;
  register: (name: string, el: HTMLSpanElement | null) => void;
}) {
  const color = tone === "accent" ? "text-accent" : tone === "dim" ? "text-muted" : "text-fg";
  return (
    <div className={`mt-5 border ${tone === "accent" ? "border-accent/20" : "border-fg/12"} px-4 py-4`}>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        {keys.map((name, i) => (
          <div key={name} className="flex items-end gap-4">
            {i > 0 ? <span className="mb-6 font-mono text-xl text-faint">:</span> : null}
            <div>
              <div className={`font-brand text-[clamp(26px,5vw,40px)] leading-none tabular-nums ${color}`}>
                <span ref={(el) => register(name, el)}>--</span>
              </div>
              <div className="mt-1.5 text-[11px] tracking-[0.16em] text-dim uppercase">{name}</div>
              <div className="text-[10px] text-faint">
                {spans?.[name] ??
                  DUR_UNITS.find((u) => u.name === name)?.talk ??
                  formatSpan(unitSeconds(name))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrbitLegend({ year }: { year: number }) {
  const marks = orbitMarksForYear(year);
  return (
    <ul className="mb-5 grid gap-1 text-xs text-muted sm:grid-cols-2">
      {marks.map((m) => (
        <li key={m.lon}>
          <span className="text-primary">{m.name}</span>
          {" · week "}
          {m.week} day {m.day}
          <span className="text-dim"> (day {m.doy})</span>
        </li>
      ))}
    </ul>
  );
}

function CalendarGrid({
  year,
  week,
  today,
}: {
  year: number;
  week: number;
  today: { week: number; day: number };
}) {
  const days = daysInWeek(week, year);
  const startDoy = (week - 1) * CAL.week + 1;
  const lastDoy = daysInYear(year);
  const orbit = orbitMarksForYear(year).filter((m) => m.week === week);

  return (
    <table className="w-full border-collapse font-mono text-sm">
      <thead>
        <tr>
          {UT_DAY_NAMES.slice(0, Math.max(days, 1)).map((n) => (
            <th key={n} className="border-b border-accent/15 px-1 py-2 text-center font-normal text-accent">
              {n}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {Array.from({ length: days }, (_, i) => i + 1).map((d) => {
            const doy = startDoy + d - 1;
            const isToday = week === today.week && d === today.day;
            const mark = orbit.find((m) => m.day === d);
            const hol =
              week === HOLIDAYS.newCycle.week && d === HOLIDAYS.newCycle.day
                ? HOLIDAYS.newCycle.label
                : doy === lastDoy
                  ? HOLIDAYS.yearEnd.label
                  : undefined;
            const label = mark?.short ?? hol;
            const title = mark ? `${mark.name} · day ${mark.doy}` : hol;
            return (
              <td
                key={d}
                title={title}
                className={`px-1 py-2.5 text-center ${
                  isToday
                    ? "bg-accent/20 font-bold text-accent"
                    : mark
                      ? "text-primary"
                      : hol
                        ? "text-fg"
                        : "text-muted"
                }`}
              >
                {d}
                {label ? <span className="mt-0.5 block text-[10px] tracking-wider">{label}</span> : null}
              </td>
            );
          })}
        </tr>
      </tbody>
    </table>
  );
}