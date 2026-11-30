import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FrontDoor } from "@/components/doors";
import {
  artistLinks,
  book,
  earlierEditions,
  zenodoArchive,
  engineDag,
  engineDecay,
  engineFilm,
  engineGame,
  engineGit,
  engineLoop,
  engineMath,
  engineNode,
  engineNotThat,
  engineSignal,
  engineStack,
  engineTokens,
  engineViews,
  engineWire,
  papers,
  socials,
  type Paper,
} from "@/content/site";
import { albumCards, singleCards, type CatalogSong } from "@/content/music";
import { LyricsModal } from "@/components/lyrics-modal";
import { WatchTapes } from "@/components/watch-tapes";
import { PlayHere } from "@/components/play-here";
import { Btn, SectionTitle, StatusPill } from "@/components/ui-bits";
import { podcast } from "@/content/podcast";

export function CallToArms() {
  return (
    <section
      id="build"
      className="border-b border-primary/12 px-[8vw] py-14 max-md:px-[6vw] max-md:py-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] tracking-[0.28em] text-primary uppercase">Call</p>
        <h2 className="font-display mt-2 text-[clamp(26px,4vw,42px)] tracking-[0.03em] text-fg">
          The git is the network
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          The ledger is the repo. Clone it. Two boxes can already countersign a loop. Building the
          missing pieces — first till, first hostile door, mappers, density — is posted work. Both
          edges sign. That is the mint path. Nobody is hiring you onto this. The git is already the
          job. Start cloning.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn href="/build" primary>
            What's needed
          </Btn>
          <Btn href="https://github.com/00ranman/extropy-engine" external>
            Clone the git
          </Btn>
          <Btn href="/web3/node">Two boxes today</Btn>
        </div>
      </div>
    </section>
  );
}

export function EnterStrip() {
  return (
    <section
      id="enter"
      className="border-b border-primary/12 px-[8vw] py-12 max-md:px-[6vw] max-md:py-10"
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[11px] tracking-[0.28em] text-primary uppercase">Extropy Engine</p>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          Start with the problem that is already yours
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-muted">
          Why pay systems fail. Why AI alignment fails. Why institutions drift. What we are
          actually counting. One door. Four paths behind it.
        </p>
        <div className="mt-8">
          <FrontDoor />
        </div>
      </div>
    </section>
  );
}

export function BookHero() {
  return (
    <section id="book" className="grid items-center gap-14 px-[8vw] py-20 max-md:gap-10 max-md:px-[6vw] max-md:py-10 md:grid-cols-2 md:gap-16">
      <div className="order-2 md:order-1">
        <div className="mb-4 text-[11px] tracking-[0.35em] text-primary uppercase">The Book</div>
        <h1 className="font-display mb-5 text-[clamp(32px,5vw,64px)] leading-[1.1] tracking-[0.04em]">
          {book.title}
        </h1>
        <p className="mb-5 text-sm tracking-[0.18em] text-accent uppercase [text-shadow:0_0_18px_rgb(34_211_238_/_0.25)]">
          {book.tagline}
        </p>
        <p className="mb-8 max-w-xl text-[15px] leading-relaxed text-muted">
          {book.byline} {book.description}
        </p>
        <div className="mb-5 flex flex-wrap gap-3">
          <Btn href={book.pdf} primary download>
            Download PDF
          </Btn>
          <Btn href={book.epub} primary download>
            Download EPUB
          </Btn>
          <Btn href={book.audio} primary external>
            Listen (Audiobook)
          </Btn>
        </div>
        <p className="text-sm text-muted">
          <a href={book.tip} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            Tap here to send $1
          </a>{" "}
          — support the author with a dollar. Entirely optional. The book is free.
        </p>
      </div>
      <div className="order-1 flex justify-center md:order-2">
        <img
          src={book.cover}
          alt="Unf*ck the World for a Dollar book cover"
          width={1400}
          height={1812}
          className="w-full max-w-[420px] border-[3px] border-[#1a1a1a] shadow-[0_0_60px_rgb(255_90_31_/_0.15),0_0_120px_rgb(120_40_200_/_0.08)]"
        />
      </div>
    </section>
  );
}

export function MusicSection() {
  const [openLyrics, setOpenLyrics] = useState<{ title: string; lyrics?: string; src?: string } | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <section id="music" className="border-t border-primary/12 px-[8vw] py-20">
      <SectionTitle className="mb-3">The Music</SectionTitle>
      <p className="mb-4 max-w-xl text-[15px] text-muted">
        Systems theory as a show: electronics, glitch, post-punk hop, circus when the tent goes up,
        ridiculous when it should be. One track argues with punk. The rest don’t stay in that lane.
        Three albums, one EP, and counting.
      </p>
      <p className="mb-12 max-w-2xl text-sm leading-relaxed text-dim">
        Hover a tile. Tracks on an album: flip it. Lyrics open here — they stay on this page.{" "}
        <Link to="/lyrics" className="text-primary hover:underline">
          Master list
        </Link>
        .
      </p>
      <div className="mb-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {albumCards.map((album) => (
          <AlbumFlip
            key={album.title}
            album={album}
            flipped={flipped === album.title}
            onFlip={() => setFlipped((cur) => (cur === album.title ? null : album.title))}
            onLyrics={(song) => setOpenLyrics({ title: song.title, lyrics: song.lyrics, src: song.src })}
          />
        ))}
      </div>

      <h3 className="font-brand mb-2 text-center text-[clamp(18px,2.4vw,26px)] tracking-[0.14em] text-fg uppercase">
        Singles
      </h3>
      <p className="mb-8 text-center font-mono text-[12px] tracking-[0.08em] text-dim">
        Standalone tracks. Hover for the one-line.
      </p>
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {singleCards.map((track) => (
          <article
            key={track.title}
            className="glitch-tile group flex flex-col"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={track.art}
                alt={track.title}
                width={1000}
                height={1000}
                className="glitch-art absolute inset-0"
                crossOrigin="anonymous"
              />
              <span className="glitch-rgb" />
              <span className="glitch-scan" />
              <div className="pointer-events-none absolute inset-0 flex items-end bg-linear-to-t from-bg via-bg/20 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="font-mono text-[12px] leading-snug text-fg">{track.desc}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2 px-4 pt-4 pb-3">
              <div className="font-mono text-[10px] tracking-[0.22em] text-dim uppercase">
                {track.year} · single
              </div>
              <div className="glitch-name text-[15px] leading-tight text-fg">{track.title}</div>
            </div>
            <div className="mt-auto flex gap-px border-t border-fg/10">
              {track.src ? <PlayHere src={track.src} /> : null}
              <button
                type="button"
                className="flex-1 py-2.5 text-center font-mono text-[10px] tracking-[0.14em] text-dim uppercase transition-colors hover:bg-primary hover:text-ink"
                onClick={() => setOpenLyrics({ title: track.title, lyrics: track.lyrics, src: track.src })}
              >
                {track.lyrics ? "Lyrics" : "No lyrics"}
              </button>
            </div>
            {track.links ? <MusicLinks links={track.links} /> : null}
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {artistLinks.map((link) => (
          <Btn key={link.href} href={link.href} external>
            {link.label}
          </Btn>
        ))}
        <Btn href="/podcast">Podcast RSS</Btn>
        <Btn href="/research-pod">Research Pod</Btn>
        <Btn href={podcast.spotify} external>
          Spotify
        </Btn>
        <Btn href={podcast.youtube} external>
          YouTube
        </Btn>
        <Btn href={podcast.apple} external>
          Apple Podcasts
        </Btn>
        <Btn href="/podcast#subscribe" primary>
          Subscribe
        </Btn>
      </div>
      {openLyrics ? (
        <LyricsModal
          title={openLyrics.title}
          lyrics={openLyrics.lyrics}
          src={openLyrics.src}
          onClose={() => setOpenLyrics(null)}
        />
      ) : null}
    </section>
  );
}

function AlbumFlip({
  album,
  flipped,
  onFlip,
  onLyrics,
}: {
  album: (typeof albumCards)[number];
  flipped: boolean;
  onFlip: () => void;
  onLyrics: (song: CatalogSong) => void;
}) {
  return (
    <article className="glitch-tile flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden">
        <img
          src={album.art}
          alt={album.title}
          width={1000}
          height={1000}
          className={`glitch-art absolute inset-0 ${flipped ? "pointer-events-none opacity-0" : "opacity-100"}`}
          crossOrigin="anonymous"
        />
        <span className={`glitch-rgb ${flipped ? "hidden" : ""}`} />
        <span className={`glitch-scan ${flipped ? "hidden" : ""}`} />
        <div
          className={`absolute inset-0 overflow-y-auto bg-bg p-4 ${flipped ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <ol className="m-0 list-none space-y-2 p-0">
            {album.songs.map((song) => (
              <li key={song.slug} className="flex items-start gap-2 font-mono text-[12px] leading-snug">
                <span className="w-5 shrink-0 text-[10px] text-dim tabular-nums">{String(song.n).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 text-fg">{song.title}</span>
                <span className="flex shrink-0 gap-2">
                  {song.src ? <PlayHere src={song.src} tiny /> : null}
                  <button
                    type="button"
                    className={`text-[10px] tracking-[0.1em] uppercase ${song.lyrics ? "text-primary hover:underline" : "text-faint"}`}
                    onClick={() => onLyrics(song)}
                  >
                    {song.lyrics ? "Lyrics" : "—"}
                  </button>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 pt-4 pb-3">
        <div className="font-mono text-[10px] tracking-[0.22em] text-dim uppercase">
          {album.year}
          {album.kind === "ep" ? " · EP" : " · album"}
          {" · "}
          {album.songs.length} tracks
        </div>
        <h3 className="glitch-name text-[16px] leading-tight text-fg">{album.title}</h3>
        <p className="font-mono text-[12px] leading-relaxed text-dim">{album.blurb}</p>
      </div>
      <button
        type="button"
        onClick={onFlip}
        className="border-t border-fg/10 py-2.5 font-mono text-[10px] tracking-[0.16em] text-dim uppercase transition-colors hover:bg-primary hover:text-ink"
      >
        {flipped ? "Cover" : "Tracks"}
      </button>
      <MusicLinks links={album.links} />
    </article>
  );
}

function MusicLinks({ links }: { links: { spotify: string; apple: string; youtube: string } }) {
  return (
    <div className="flex gap-px border-t border-fg/10">
      {[
        ["Spotify", links.spotify],
        ["Apple", links.apple],
        ["YT", links.youtube],
      ].map(([label, href]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 text-center font-mono text-[10px] tracking-[0.14em] text-dim uppercase transition-colors hover:bg-primary hover:text-ink"
        >
          {label}
        </a>
      ))}
    </div>
  );
}

export function Manifesto() {
  return (
    <section className="border-t border-accent/15 bg-linear-to-b from-bg/95 to-[rgb(120_40_200_/_0.03)] px-[8vw] py-20 text-center">
      <h2 className="font-display mb-5 text-[clamp(24px,3vw,38px)] tracking-[0.06em] text-accent [text-shadow:0_0_20px_rgb(34_211_238_/_0.2)]">
        Everything turns to fungus eventually.
      </h2>
      <p className="mx-auto mb-4 max-w-xl text-[15px] leading-loose text-muted">
        Concrete cracks. Empires compost. Mycelium runs the network the towers forgot they were
        standing on. The book is the field guide. The music is the soundtrack.
      </p>
      <p className="mt-6 text-xs tracking-[0.15em] text-[#666]">
        Built by Randall Gossett. Original conspirator: Perplexity Computer. This remake: Grok
        Build.
      </p>
    </section>
  );
}

function isOnSitePage(href: string) {
  return href.startsWith("/") && !/\.pdf($|\?)/i.test(href);
}

function PaperCard({ paper }: { paper: Paper }) {
  const sameTab = isOnSitePage(paper.href);
  const linkProps = sameTab
    ? {}
    : { target: "_blank" as const, rel: "noreferrer" };

  if (paper.academia) {
    return (
      <div className="flex flex-col border border-primary/18 bg-[rgb(20_12_8_/_0.45)] transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_12px_28px_rgb(255_90_31_/_0.12)]">
        <a href={paper.href} {...linkProps} className="block px-[22px] pt-[22px] pb-[18px]">
          <div className="mb-2.5 font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
            {paper.tag}
          </div>
          <h3 className="font-display text-base leading-snug font-normal tracking-[0.02em]">
            {paper.title}
          </h3>
        </a>
        <a
          href={paper.academia}
          target="_blank"
          rel="noreferrer"
          className="border-t border-primary/18 px-[22px] py-3 font-mono text-[11px] tracking-[0.18em] text-primary uppercase hover:bg-primary/8"
        >
          ↳ Read on Academia
        </a>
      </div>
    );
  }
  return (
    <a
      href={paper.href}
      {...linkProps}
      className="block border border-primary/18 bg-[rgb(20_12_8_/_0.45)] px-[22px] py-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-[rgb(40_18_10_/_0.6)] hover:shadow-[0_12px_28px_rgb(255_90_31_/_0.12)]"
    >
      <div className="mb-2.5 font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
        {paper.tag}
      </div>
      <h3 className="font-display text-base leading-snug font-normal tracking-[0.02em]">
        {paper.title}
      </h3>
    </a>
  );
}

export function PapersSection() {
  return (
    <section id="papers" className="border-t border-primary/12 px-[8vw] py-20">
      <SectionTitle className="mb-3 text-center">The Papers</SectionTitle>
      <p className="mx-auto mb-10 max-w-xl text-center text-[15px] leading-relaxed text-muted">
        Recursive entropy reduction in writing. Frameworks, formulas, and field notes from the long
        argument with reality.
      </p>
      <div className="mx-auto grid max-w-[1100px] gap-[18px] md:grid-cols-2">
        {papers.map((paper) => (
          <PaperCard key={paper.title} paper={paper} />
        ))}
      </div>

      <div id="earlier-editions" className="mx-auto mt-16 max-w-[1100px] border-t border-primary/10 pt-12">
        <h3 className="font-display mb-2 text-center text-[clamp(20px,2.6vw,28px)] tracking-[0.08em]">
          Earlier editions
        </h3>
        <p className="mx-auto mb-8 max-w-lg text-center text-sm text-dim">
          Superseded specs. Still readable. Codex v2.1 and Universal Times v4.2 are current.
        </p>
        <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {earlierEditions.map((paper) => (
            <PaperCard key={paper.title} paper={paper} />
          ))}
        </div>
      </div>

      <div id="zenodo-archive" className="mx-auto mt-16 max-w-[1100px] border-t border-primary/10 pt-12">
        <h3 className="font-display mb-2 text-center text-[clamp(20px,2.6vw,28px)] tracking-[0.08em]">
          Filed on Zenodo
        </h3>
        <p className="mx-auto mb-8 max-w-lg text-center text-sm text-dim">
          Every work below is deposited on Zenodo, the open repository run by CERN, with a DOI that
          resolves permanently and view and download counts on the public record. Cite the DOI, not
          a platform link.
        </p>
        <div className="grid gap-[18px] md:grid-cols-2">
          {zenodoArchive.map((work) => (
            <a
              key={work.doi}
              href={`https://doi.org/${work.doi}`}
              target="_blank"
              rel="noreferrer"
              className="block border border-primary/18 bg-[rgb(20_12_8_/_0.45)] px-[22px] py-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-[rgb(40_18_10_/_0.6)] hover:shadow-[0_12px_28px_rgb(255_90_31_/_0.12)]"
            >
              <div className="mb-2.5 font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
                {work.kind}
              </div>
              <h4 className="font-display text-base leading-snug font-normal tracking-[0.02em]">
                {work.title}
              </h4>
              <div className="mt-3 font-mono text-[11px] tracking-[0.14em] text-dim">
                DOI {work.doi}
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3.5">
        <Btn href="https://rgossett1.academia.edu/research#papers" external>
          All Papers on Academia →
        </Btn>
        <Btn href="https://github.com/00ranman" external>
          Source on GitHub →
        </Btn>
      </div>
    </section>
  );
}

export function EngineSection() {
  return (
    <section id="engine" className="border-t border-primary/12 px-[8vw] py-[90px] max-md:px-[6vw]">
      <span id="suite" className="sr-only" />
      <SectionTitle className="mb-3 text-center">How it runs</SectionTitle>
      <p className="mx-auto mb-6 max-w-2xl text-center text-[15px] leading-relaxed text-muted">
        Order has a price: you show up, both edges sign, the spark dies in the sale, standing does
        not leave your hand as cash. People want the surplus without that. This is the machine that
        refuses to pay them anyway.
      </p>
      <p className="mx-auto mb-12 max-w-2xl text-center text-[15px] leading-relaxed text-muted">
        Not two apps. Not a server in the sky. Faces: errands, house, quests, shops. SignalFlow
        packages the claim. The kernel mints. This domain is papers and a clock. The Engine runs
        on spare-room laptops.
      </p>

      <div id="film" className="scroll-mt-24 mx-auto mb-12 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineFilm.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineFilm.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineFilm.lead}</p>
        <video
          className="mt-5 aspect-video w-full border border-fg/12 bg-bg"
          controls
          playsInline
          preload="metadata"
          poster={engineFilm.poster}
        >
          <source src={engineFilm.src} type="video/mp4" />
        </video>
        <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">{engineFilm.duration} · hosted here</p>
        <WatchTapes />
      </div>

      <div className="mx-auto mb-12 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineGame.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineGame.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineGame.lead}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dim">{engineGame.why}</p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        {(["consumer", "house", "quests", "merchant"] as const).map((key) => {
          const view = engineViews[key];
          return (
            <div key={key} className="border border-primary/16 bg-surface/40 px-5 py-6">
              <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{view.kicker}</p>
              <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{view.title}</h3>
              {"formula" in view && view.formula ? (
                <p className="font-brand mt-3 text-lg tracking-[0.04em] text-fg">{view.formula}</p>
              ) : null}
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {view.lines.map((line, i) => (
                  <li key={line} className="flex gap-3">
                    <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
      <p className="mx-auto mt-3 max-w-5xl font-mono text-[11px] tracking-[0.08em]">
        <Link to="/faq" hash="milk" className="text-primary hover:underline">
          Can I still pay cash for milk? →
        </Link>
        <span className="text-faint"> · </span>
        <Link to="/glossary" hash="emergent-product" className="text-primary hover:underline">
          Emergent Product →
        </Link>
        <span className="text-faint"> · </span>
        <a href="#stack" className="text-primary hover:underline">
          The git →
        </a>
      </p>

      <div id="stack" className="mx-auto mt-10 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineStack.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineStack.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineStack.lead}</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {engineStack.groups.map((g) => (
            <div key={g.heading}>
              <p className="font-mono text-[10px] tracking-[0.22em] text-primary uppercase">{g.heading}</p>
              <ul className="mt-3 space-y-3">
                {g.items.map((item) => (
                  <li key={item.name} className="text-sm leading-relaxed">
                    <a href={item.href} className="font-mono text-[12px] text-fg hover:text-primary" target="_blank" rel="noreferrer">
                      {item.name}
                    </a>
                    <span className="text-muted"> — {item.d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineSignal.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineSignal.title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{engineSignal.lead}</p>
        <ol className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-muted">
          {engineSignal.steps.map((line, i) => (
            <li key={line} className="flex gap-3">
              <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-dim">{engineSignal.privacy}</p>
      </div>

      <div id="node" className="mx-auto mt-10 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineNode.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineNode.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineNode.lead}</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{engineNode.did}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{engineNode.zkp}</p>
        <ul className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
          {engineNode.points.map((p) => (
            <li key={p.t} className="flex gap-3">
              <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-primary">{p.t}</span>
              <span>{p.d}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-dim">{engineNode.today}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.08em]">
          <Link to="/faq" hash="did" className="text-primary hover:underline">
            How do I get a DID? →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/how-it-runs" hash="zkp" className="text-primary hover:underline">
            Yes or no at the door →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/how-it-runs" hash="wire" className="text-primary hover:underline">
            The pipe →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/glossary" hash="did" className="text-primary hover:underline">
            DID →
          </Link>
        </p>
      </div>

      <div id="wire" className="scroll-mt-24 mx-auto mt-10 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineWire.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineWire.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineWire.lead}</p>
        <ul className="mt-5 max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
          {engineWire.points.map((p) => (
            <li key={p.t} className="flex gap-3">
              <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-primary">{p.t}</span>
              <span>{p.d}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-dim">{engineWire.today}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.08em]">
          <Link to="/faq" hash="wire" className="text-primary hover:underline">
            TCP? Web3? →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/glossary" hash="the-pipe" className="text-primary hover:underline">
            The pipe →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/glossary" hash="lan-first" className="text-primary hover:underline">
            LAN-first →
          </Link>
        </p>
      </div>

      <div id="not-a-panopticon" className="mx-auto mt-10 max-w-5xl border border-primary/22 bg-primary/4 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineNotThat.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineNotThat.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{engineNotThat.lead}</p>

        <div id="zkp" className="scroll-mt-24 mt-8 border-t border-primary/18 pt-6">
          <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineNotThat.zkpKicker}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{engineNotThat.zkpLead}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{engineNotThat.chip}</p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-primary uppercase">{engineNotThat.loopTitle}</p>
          <ol className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
            {engineNotThat.loop.map((p, i) => (
              <li key={p.t} className="flex gap-3">
                <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-primary">{p.t}</span>
                  <span className="text-faint"> — </span>
                  {p.d}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl border border-fg/12 bg-bg/40 px-4 py-3 text-sm leading-relaxed text-dim">
            {engineNotThat.photocopy}
          </p>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">{engineNotThat.close}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.08em]">
          <Link to="/faq" hash="panopticon" className="text-primary hover:underline">
            Is this a panopticon? →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/faq" hash="zkp" className="text-primary hover:underline">
            What is a ZKP? →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/glossary" hash="zkp" className="text-primary hover:underline">
            ZKP →
          </Link>
          <span className="text-faint"> · </span>
          <Link to="/glossary" hash="digital-autarky" className="text-primary hover:underline">
            Digital Autarky →
          </Link>
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border border-accent/18 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-accent uppercase">Under the floor</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">Mint, then maybe burn</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
          Every confirm writes a vertex. Parents are causal, not a block. XP at close is
          standing. Leak starts. Burn anytime. The long-horizon mechanism that still has weight is late
          mint — a later huge ΔS, citation-gated, minted *now* — not clawing a lawn from thirty years ago. That
          lawn is already dust on the 0.99ⁿ curve. You do not spend XP.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {engineLoop.map((step) => (
            <div key={step.code} className="border border-fg/10 px-4 py-4">
              <div className="font-brand text-lg tracking-[0.08em] text-fg">{step.code}</div>
              <p className="mt-2 text-xs leading-relaxed text-dim">{step.note}</p>
            </div>
          ))}
        </div>
        <div id="decay" className="mt-6 border border-fg/10 px-4 py-4">
          <p className="font-mono text-[10px] tracking-[0.22em] text-primary uppercase">{engineDecay.kicker}</p>
          <h4 className="font-display mt-2 text-lg tracking-[0.03em]">{engineDecay.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{engineDecay.lead}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {engineDecay.rows.map((r) => (
              <li key={r.t} className="text-sm">
                <span className="font-mono text-[11px] tracking-[0.12em] text-primary">{r.t}</span>
                <span className="mt-1 block text-xs leading-relaxed text-dim">{r.d}</span>
              </li>
            ))}
          </ul>
          {engineDecay.body.map((p) => (
            <p key={p.slice(0, 24)} className="mt-3 text-sm leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
        <span id="tokens" />
        <div id="ledger" className="mt-6 scroll-mt-24">
          <p className="font-mono text-[10px] tracking-[0.22em] text-primary uppercase">Records and meters</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {engineTokens.map((tok) => (
              <div key={tok.t} className="flex gap-3 text-sm">
                <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-primary">{tok.t}</span>
                <span className="text-muted">{tok.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border border-fg/12 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-dim uppercase">{engineMath.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineMath.title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">{engineMath.lead}</p>
        <p className="font-brand mt-5 text-[clamp(18px,3.4vw,28px)] tracking-[0.03em] text-fg">
          {engineMath.formula}
        </p>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-dim">
          {engineMath.floor}{" "}
          <Link to="/glossary" hash="irreducible-floor" className="text-primary hover:underline">
            Glossary →
          </Link>
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {engineMath.terms.map((term) => (
            <div key={term.t} className="flex gap-3 text-sm">
              <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-primary">{term.t}</span>
              <span className="text-muted">{term.d}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-faint">{engineMath.source}</p>
        <div className="mt-6 max-w-2xl space-y-3 text-sm leading-relaxed text-muted">
          {engineMath.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p>
            <Link to="/glossary" hash="glass-of-water" className="text-primary hover:underline">
              Glossary — the glass of water →
            </Link>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border border-primary/16 px-5 py-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">{engineDag.kicker}</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">{engineDag.title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{engineDag.lead}</p>
        <ol className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-muted">
          {engineDag.points.map((line, i) => (
            <li key={line.slice(0, 28)} className="flex gap-3">
              <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.08em]">
          <Link to="/faq" className="text-primary hover:underline">
            FAQ →
          </Link>
          <Link to="/glossary" hash="not-a-metaphor" className="text-primary hover:underline">
            Not a metaphor →
          </Link>
          <Link to="/glossary" hash="bits-equivalent" className="text-primary hover:underline">
            Bits-equivalent →
          </Link>
          <Link to="/glossary" hash="late-mint" className="text-primary hover:underline">
            Late mint →
          </Link>
          <Link to="/glossary" hash="citation-gated" className="text-primary hover:underline">
            Citation-gated →
          </Link>
          <Link to="/glossary" hash="late-burn" className="text-primary hover:underline">
            Late burn →
          </Link>
          <Link to="/glossary" hash="xp-decay" className="text-primary hover:underline">
            XP decay →
          </Link>
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-5xl">
        <p className="font-mono text-[10px] tracking-[0.24em] text-dim uppercase">On git, today</p>
        <h3 className="font-display mt-2 text-xl tracking-[0.04em]">What's code</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
          Kernel is MIT, TypeScript, Docker. Happy path closes. Handshake is two machines, signed.
          Packages are skeletons. Contracts are the truth. Clone it.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {engineGit.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="block border border-primary/14 p-5 transition-colors hover:border-primary/50"
            >
              <StatusPill status={item.status} className="mb-3" />
              <div className="font-display text-[17px] tracking-[0.03em]">{item.name}</div>
              <p className="mt-2 text-xs leading-relaxed text-dim">{item.note}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="border border-primary/16 px-5 py-6">
          <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">A node</p>
          <h3 className="font-display mt-2 text-xl tracking-[0.04em]">Bring your own machine</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Clone the engine. Compose up. Run the happy-path script. Handshake a peer from a laptop
            if you want to see two machines talk. That is a node. Not a product. Equipment you
            already have.
          </p>
          <pre className="mt-4 overflow-x-auto border border-fg/10 bg-bg px-3 py-3 font-mono text-[11px] leading-relaxed text-dim">
            {`git clone https://github.com/00ranman/extropy-engine
cd extropy-engine
docker compose up --build -d
./scripts/test-happy-path.sh`}
          </pre>
        </div>
        <div className="border border-primary/16 px-5 py-6">
          <p className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">A DFAO</p>
          <h3 className="font-display mt-2 text-xl tracking-[0.04em]">
            Decentralized Fractal Autonomous Organization
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Same loop at every size: post, do, confirm. NANO is one person. MICRO is a team. MESO a
            community. MACRO a city. PLANETARY the mesh. Those are labels for a suggested rule set,
            not a headcount cap. Eight people is still a team. Nest when you grow a second crew.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-dim">
            A box is on the roadmap as a product: plug-in node, PSLL, optional sensor, so you are
            not babysitting Docker. For-profit. Not a 501(c) — that paperwork is more entropy than
            it saves. Surplus after a salary and keeping the lights on goes into R&D, nodes
            where people actually need them, maybe later compute you can run a model on without
            owning the rack. Not shipping. If you can clone the repo you do not need the box.
          </p>
          <a
            href="/dfao"
            className="mt-5 inline-block font-mono text-[11px] tracking-[0.2em] text-primary uppercase hover:underline"
          >
            Scales and mechanics →
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-5xl flex-wrap gap-3">
        <Btn href="https://github.com/00ranman/extropy-engine" external>
          Monorepo
        </Btn>
        <Btn href="/docs/Extropy_Codex_v2.1_Comprehensive.pdf">Codex v2.1</Btn>
        <Btn href="/dfao">DFAO</Btn>
        <Btn href="/open-problems">Open problems</Btn>
      </div>
    </section>
  );
}

export function FollowSection() {
  return (
    <section
      id="follow"
      className="border-t border-accent/15 bg-linear-to-b from-bg/95 to-primary/4 px-[8vw] py-20 text-center"
    >
      <h2 className="font-display mb-5 text-[clamp(26px,3.5vw,42px)] tracking-[0.08em] text-primary [text-shadow:0_0_20px_rgb(255_90_31_/_0.3)]">
        Follow me everywhere.
      </h2>
      <p className="mx-auto mb-9 max-w-xl text-[15px] leading-relaxed text-muted">
        I don't run on a schedule. I move when I see the opportunity and bring order to the chaos
        when it matters. No newsletter, no performance. Just follow me on every platform, turn on
        notifications, and you'll catch it when it drops. I'll be more valuable than anything else
        in your feed. That's not ego — that's just extropy. If talk-to-text writes entropy or
        lad-narrows,{" "}
        <a href="/say" className="text-primary hover:underline">
          teach the phone the names
        </a>
        . Podcast RSS lives at{" "}
        <a href="/podcast" className="text-primary hover:underline">
          /podcast
        </a>
        .
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {socials.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="me noreferrer"
            className="border border-primary/25 bg-primary/4 px-[22px] py-3 font-mono text-[11px] font-bold tracking-[0.25em] uppercase transition-all hover:border-primary hover:bg-primary hover:text-ink hover:shadow-[0_0_24px_rgb(255_90_31_/_0.4)]"
          >
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
