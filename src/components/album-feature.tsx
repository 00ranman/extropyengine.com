import { useEffect, useRef, useState } from "react";
import { Btn, SectionTitle } from "@/components/ui-bits";
import { bedSnapshot, isBedPlaying, subscribeBed, toggleBed } from "@/lib/audio-bed";
import { cn } from "@/lib/utils";

export const SUNO_ALBUM_URL =
  "https://suno.com/album/e561d1ea-d775-4123-9b80-f1313c241128";
export const SUNO_ARTIST_URL = "https://suno.com/@lladnaros";

const TRACKS: { title: string; file: string }[] = [
  { title: "Map Word", file: "01-map-word.mp3" },
  { title: "Rehearsing", file: "02-rehearsing.mp3" },
  { title: "Freedom Isn't Free (Thank a Slogan)", file: "03-freedom-isnt-free.mp3" },
  { title: "Civilizational Facepalm '26", file: "04-civilizational-facepalm-26.mp3" },
  { title: "No Confidence", file: "05-no-confidence.mp3" },
  { title: "Map Word Part 2", file: "06-map-word-part-2.mp3" },
  { title: "Mirage Math", file: "07-mirage-math.mp3" },
  { title: "You Know", file: "08-you-know.mp3" },
  { title: "A Thousand Times", file: "09-a-thousand-times.mp3" },
  { title: "Nothing Too Small", file: "10-nothing-too-small.mp3" },
  { title: "Arguing With Myself", file: "11-arguing-with-myself.mp3" },
  { title: "One Inch", file: "12-one-inch.mp3" },
  { title: "Looking Ethical", file: "13-looking-ethical.mp3" },
  { title: "You Ain't Never Had a Loop Like Me", file: "14-loop-like-me.mp3" },
];

/**
 * Arguing with Strangers, the new Lladnaros album, streaming in full at the
 * top of /music ahead of its December 15 release.
 *
 * Playback runs on one shared <audio> element owned by this section, at full
 * volume, separate from the site's low-volume audio bed. The two still hand
 * off cleanly: the track buttons carry the `play-here` class, so the bed's
 * gesture auto-start (see quiet-player) skips them, and starting a track
 * yields the bed via toggleBed(), which parks it until the visitor turns it
 * back on. If the bed starts up again while an album track is playing, the
 * album track pauses. One song at a time, either way.
 */
export function AlbumFeature() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bedYieldAtRef = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  // If the audio bed starts playing while an album track is on, the album
  // yields. Signals within a moment of our own deliberate bed pause are the
  // bed fading out, not the bed starting up, so they are ignored.
  useEffect(() => {
    const unsub = subscribeBed(() => {
      if (Date.now() - bedYieldAtRef.current < 800) return;
      const el = audioRef.current;
      if (el && !el.paused && !bedSnapshot().paused) el.pause();
    });
    return unsub;
  }, []);

  // Leaving the page stops the album; the bed is a module singleton and
  // manages itself.
  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) {
        el.pause();
        el.removeAttribute("src");
        el.load();
      }
    };
  }, []);

  const playTrack = (i: number) => {
    const el = audioRef.current;
    if (!el) return;
    // The bed steps aside for the album, and stays aside (toggleBed marks
    // the pause as the visitor's own choice) until it is toggled back on.
    if (isBedPlaying()) {
      bedYieldAtRef.current = Date.now();
      toggleBed();
    }
    const src = `/music/${TRACKS[i].file}`;
    if (current !== i || !el.src.endsWith(TRACKS[i].file)) {
      el.src = src;
      el.currentTime = 0;
    }
    setCurrent(i);
    void el.play().catch(() => {
      /* the row state resyncs from the element's own events */
    });
  };

  const toggleTrack = (i: number) => {
    const el = audioRef.current;
    if (!el) return;
    if (current === i && !el.paused) {
      el.pause();
      return;
    }
    playTrack(i);
  };

  const onEnded = () => {
    if (current !== null && current < TRACKS.length - 1) {
      playTrack(current + 1);
    } else {
      setPlaying(false);
    }
  };

  return (
    <section id="arguing-with-strangers" className="px-[8vw] py-20">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr]">
        <div className="flex justify-center">
          <img
            src="/music/cover.jpg"
            alt="Arguing with Strangers album cover"
            width={1600}
            height={1600}
            className="w-full max-w-[380px] border-[3px] border-[#1a1a1a] shadow-[0_0_60px_rgb(255_90_31_/_0.15),0_0_120px_rgb(34_211_238_/_0.08)]"
          />
        </div>
        <div>
          <p className="text-[11px] tracking-[0.28em] text-primary uppercase">
            New album · Lladnaros
          </p>
          <SectionTitle className="mt-3 mb-4">Arguing with Strangers</SectionTitle>
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
            Fourteen tracks of systems theory argued out loud: map words, slogan debts,
            facepalms at civilizational scale, and one loop nobody has had before. The
            album officially releases December 15. It is streaming here, in full, free,
            right now.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Btn href={SUNO_ALBUM_URL} primary external>
              Listen on Suno
            </Btn>
            <Btn href={SUNO_ARTIST_URL} external>
              Follow Lladnaros on Suno
            </Btn>
          </div>
          <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-dim">
            Press play on any track. One at a time, all the way through.
          </p>
        </div>
      </div>

      <ol className="mt-14 border-t border-fg/10">
        {TRACKS.map((track, i) => {
          const isCurrent = current === i;
          const isOn = isCurrent && playing;
          return (
            <li key={track.file} className="border-b border-fg/10">
              <button
                type="button"
                onClick={() => toggleTrack(i)}
                aria-pressed={isOn}
                aria-label={`${isOn ? "Pause" : "Play"} ${track.title}`}
                className={cn(
                  "play-here flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors",
                  isCurrent ? "bg-primary/8" : "hover:bg-primary/5",
                )}
              >
                <span
                  className={cn(
                    "flex w-8 shrink-0 items-center justify-center text-base",
                    isCurrent ? "text-primary" : "text-dim",
                  )}
                  aria-hidden="true"
                >
                  {isOn ? "‖" : "▶"}
                </span>
                <span className="w-8 shrink-0 font-mono text-[12px] tracking-[0.14em] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 text-[15px] leading-tight",
                    isCurrent ? "text-primary" : "text-fg",
                  )}
                >
                  {track.title}
                </span>
                {isCurrent ? (
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
                    {isOn ? "Now playing" : "Paused"}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-12">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: 12 }}
          src="https://open.spotify.com/embed/album/559KWKWoLIGtu1CvND67Mm?utm_source=generator"
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Arguing with Strangers on Spotify"
        />
      </div>

      <audio
        ref={audioRef}
        preload="none"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={onEnded}
        className="hidden"
      />
    </section>
  );
}
