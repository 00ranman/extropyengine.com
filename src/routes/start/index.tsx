import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Headphones,
  RotateCcw,
  Sigma,
} from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { SiteShell } from "@/components/site-shell";
import { stops, type Stop } from "@/content/block";
import { pocketSheetHref } from "@/content/pockets";

const title = "Would you sign off on this? | Extropy Engine";
const description =
  "Check four jobs on one block. See what the Extropy Engine records when the work gets done, who checks it and what happens when the evidence changes.";

export const Route = createFileRoute("/start/")({
  component: StartHere,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
});

// Keep the printed /start/<topic> links and ordinary Back/Forward working.
// The static host has no fragment at render time.
function onHashChange(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

type Pick = 0 | 1;
type Answers = [] | [Pick] | [Pick, Pick];
type Progress = Record<string, Answers>;
const phases = ["Claim", "Check", "Record"];
const tint = (stop: Stop) => ({ "--spot": stop.color }) as CSSProperties;

function StartHere() {
  const hash = useSyncExternalStore(
    onHashChange,
    () => location.hash.slice(1),
    () => "",
  );
  const active = stops.find((s) => s.id === hash);
  const [progress, setProgress] = useState<Progress>({});
  const [hovered, setHovered] = useState("");
  const complete = (stop: Stop) => progress[stop.id]?.length === 2;
  const count = stops.filter(complete).length;
  const answers: Answers = active ? (progress[active.id] ?? []) : [];
  const main = useRef<HTMLElement>(null);
  const initial = useRef(true);

  useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    setHovered("");
    const region = main.current;
    if (!region) return;
    region.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    region.scrollIntoView({ block: "start", behavior: "instant" });
  }, [active, answers.length]);

  function highlight(s: Stop) {
    return {
      onMouseEnter: () => setHovered(s.id),
      onMouseLeave: () => setHovered(""),
      onFocus: () => setHovered(s.id),
      onBlur: () => setHovered(""),
    };
  }

  return (
    <SiteShell>
      <main id="map" ref={main} className="block-tour" data-visiting={!!active}>
        {!active && (
          <div className="block-intro">
            <p className="block-label">Start here &nbsp; / &nbsp; A walk around the block</p>
            <h1 tabIndex={-1}>
              Would you <span>sign off</span> on this?
            </h1>
            <p>
              I’m building a public record of the work we do for each other. I can write “gate fixed” on a
              work order all goddamn day. How fast can you run compared to your dog?
            </p>
          </div>
        )}

        <div className="block-spread">
          <div className="block-art">
            <div className="block-map">
              <img src="/block-map.svg" width="720" height="480" alt="" />
              <svg viewBox="0 0 720 480" aria-hidden="true">
                {stops.map((stop) => {
                  const [x, y] = stop.pin;
                  const lit = hovered ? hovered === stop.id : active === stop;
                  return (
                    <g key={stop.id} style={tint(stop)} className={lit ? "block-lit" : ""}>
                      <path d={`M${x} ${y} L${x > 360 ? x - 56 : x + 56} ${y > 360 ? y - 30 : y + 30}`} />
                      <circle cx={x > 360 ? x - 56 : x + 56} cy={y > 360 ? y - 30 : y + 30} r="4" />
                    </g>
                  );
                })}
              </svg>
              {stops.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-label={`${s.number} · ${s.place}${complete(s) ? " · reviewed" : ""}`}
                  aria-current={s === active ? "location" : undefined}
                  className="block-target"
                  data-lit={hovered ? hovered === s.id : active === s}
                  style={tint(s)}
                  {...highlight(s)}
                >
                  <span className="block-zone" style={{ clipPath: s.zone }} aria-hidden />
                  <span
                    className="block-pin"
                    style={{ left: `${s.pin[0] / 7.2}%`, top: `${s.pin[1] / 4.8}%` }}
                  >
                    <span>{complete(s) ? <Check size={20} aria-hidden /> : s.number}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="block-caption">
              {count
                ? `${count} of 4 reviewed`
                : active
                  ? "Pick another stop anytime"
                  : "Four examples · Pick any one"}
              <span className="block-meter" aria-hidden>
                {stops.map((s) => (
                  <i key={s.id} style={tint(s)} data-done={complete(s)} />
                ))}
              </span>
            </p>
          </div>

          {!active ? (
            <nav className="block-list" aria-label="Pick a job to check">
              {stops.map((s) => (
                <a key={s.id} href={`#${s.id}`} style={tint(s)} {...highlight(s)} data-lit={hovered === s.id}>
                  <span className="block-num">{s.number}</span>
                  <span>
                    <span className="block-label">
                      {s.place}
                      {complete(s) ? " · Reviewed" : progress[s.id]?.length ? " · Resume" : ""}
                    </span>
                    <strong>{s.hook}</strong>
                  </span>
                  <ArrowRight size={19} aria-hidden />
                </a>
              ))}
            </nav>
          ) : (
            <Visit
              stop={active}
              answers={answers}
              setAnswers={(steps) => setProgress((prev) => ({ ...prev, [active.id]: steps }))}
              next={
                stops.find((s) => Number(s.number) > Number(active.number) && !complete(s)) ??
                stops.find((s) => !complete(s))
              }
            />
          )}
        </div>

        <nav className="block-exits" aria-label="Other ways to start">
          <a href={pocketSheetHref}>
            <FileText aria-hidden />
            <span>
              Start your own pocket<small>Put your first test on paper</small>
            </span>
          </a>
          <a href="/music/01-map-word.mp3">
            <Headphones aria-hidden />
            <span>
              Play “Map Word”<small>Lladnaros · Hear the argument</small>
            </span>
          </a>
          <a href="/open-problems">
            <Sigma aria-hidden />
            <span>
              Try to break it<small>Start with the open problems</small>
            </span>
          </a>
        </nav>
        <noscript>
          {stops.map((s) => (
            <section key={s.id} id={s.id} style={tint(s)} className="block-static">
              <h2>{s.hook}</h2>
              <p>{s.setup}</p>
              <details>
                <summary>{s.question}</summary>
                <p>{s.evidence}</p>
                <p>{s.record}</p>
                <p>{s.lesson}</p>
                <a href={s.more[1]}>{s.more[0]}</a>
              </details>
            </section>
          ))}
        </noscript>
      </main>
    </SiteShell>
  );
}

function Visit({
  stop,
  answers,
  setAnswers,
  next,
}: {
  stop: Stop;
  answers: Answers;
  setAnswers: (steps: Answers) => void;
  next?: Stop;
}) {
  const [first, second] = answers;
  const phase = answers.length;

  function choose(pick: Pick) {
    setAnswers(first === undefined ? [pick] : [first, pick]);
  }

  return (
    <section className="block-visit" style={tint(stop)} aria-labelledby="visit-heading">
      <div className="block-tools">
        <a href="#map">
          <ArrowLeft size={16} aria-hidden /> All stops
        </a>
        {phase > 0 && (
          <button type="button" onClick={() => setAnswers([])}>
            <RotateCcw size={14} aria-hidden /> Try again
          </button>
        )}
      </div>
      <ol className="block-steps" aria-label="Steps in this example">
        {phases.map((label, i) => (
          <li key={label} aria-current={phase === i ? "step" : undefined} data-reached={phase >= i}>
            {label}
          </li>
        ))}
      </ol>
      <div className="block-scene" key={phase}>
        <p className="block-label">
          Example {stop.number} &nbsp; / &nbsp; {stop.place}
        </p>
        <h1 id="visit-heading" tabIndex={-1}>
          {phase === 0 ? stop.hook : phase === 1 ? stop.check : stop.status}
        </h1>
        {first === undefined ? (
          <p>{stop.setup}</p>
        ) : second === undefined ? (
          <>
            <p>{stop.feedback[first]}</p>
            <p className="block-evidence">{stop.evidence}</p>
          </>
        ) : (
          <>
            <p>{stop.result[second]}</p>
            <div className="block-evidence">
              <strong className="block-label">Example record</strong>
              {stop.record}
            </div>
            <p>{stop.lesson}</p>
            <a href={stop.more[1]} className="block-deep">
              {stop.more[0]} <ArrowUpRight className="inline" size={16} aria-hidden />
            </a>
          </>
        )}
        {phase < 2 ? (
          <fieldset>
            <legend>{phase === 0 ? stop.question : "Your call"}</legend>
            {(phase === 0 ? stop.options : stop.calls).map((answer, i) => (
              <button type="button" key={answer} onClick={() => choose(i === 0 ? 0 : 1)}>
                {answer}
                <ArrowRight size={18} aria-hidden />
              </button>
            ))}
          </fieldset>
        ) : (
          <a className="block-next" href={next ? `#${next.id}` : pocketSheetHref}>
            {next ? `Next stop · ${next.place}` : "Try it on your own block"}{" "}
            <ArrowRight size={18} aria-hidden />
          </a>
        )}
      </div>
    </section>
  );
}
