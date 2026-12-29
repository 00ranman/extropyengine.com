import { Link, useRouterState } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState } from "react";
import { primaryNav, site, socials, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

function isHashLink(href: string) {
  return href.startsWith("/#") || href.startsWith("#");
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const focusedPage = /^\/(start|dollar|supporters)\/?$/.test(pathname);
  const compact = focusedPage || pathname === "/";
  const header = useRef<HTMLElement>(null);
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open && !openMenu) return;
    function dismiss() {
      setOpen(false);
      setOpenMenu(null);
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) dismiss();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      const expanded = header.current?.querySelectorAll<HTMLButtonElement>('button[aria-expanded="true"]');
      const trigger = Array.from(expanded ?? [])
        .reverse()
        .find((button) => button.offsetWidth);
      if (openMenu) setOpenMenu(null);
      else setOpen(false);
      trigger?.focus();
    }
    const query = window.matchMedia?.("(min-width: 768px)");
    query?.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      query?.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, openMenu]);

  return (
    <div className="site-frame relative min-h-dvh bg-bg text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-60 focus:bg-primary focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="bg-veil pointer-events-none fixed inset-0 z-0 no-print" />
      {pathname === "/" && <VoteBanner />}
      <header
        ref={header}
        className="no-print sticky top-0 z-50 border-b border-primary/12 bg-bg/92 backdrop-blur-md"
      >
        <div
          className={cn(
            "relative flex flex-col items-center justify-center px-6 md:px-10",
            compact ? "min-h-14 py-2" : "py-4 md:py-5",
          )}
        >
          <Link
            to="/"
            className={cn(
              "brand-lockup",
              compact
                ? "text-xl md:text-2xl"
                : "text-[clamp(22px,4.4vw,42px)] max-md:text-[clamp(20px,7vw,28px)]",
            )}
            aria-label="Extropy Engine"
            onClick={() => setOpen(false)}
          >
            <span className="extropy">{site.wordmarkLeft}</span>
            <span className="engine">{site.wordmarkRight}</span>
          </Link>
          {!compact && (
            <p className="mt-2 text-center text-[11px] tracking-[0.22em] text-accent uppercase [text-shadow:0_0_14px_rgb(34_211_238_/_0.35)] max-md:text-[9px] max-md:tracking-[0.14em]">
              {site.tagline}
            </p>
          )}
          <button
            type="button"
            className="absolute top-1/2 right-3 z-10 flex size-11 -translate-y-1/2 items-center justify-center text-[26px] leading-none text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => {
              setOpenMenu(null);
              setOpen((v) => !v);
            }}
          >
            {open ? "×" : "☰"}
          </button>
        </div>

        <nav
          aria-label="Site"
          className="ee-menu hidden items-center justify-center gap-1 border-t border-primary/12 px-6 py-2 text-[11px] tracking-[0.18em] uppercase md:flex"
        >
          {primaryNav.map((item) =>
            "groups" in item ? (
              <Fragment key={item.label}>
                <DropTrigger
                  label={item.label}
                  open={openMenu === item.label}
                  desktop
                  onToggle={() => setOpenMenu((cur) => (cur === item.label ? null : item.label))}
                />
                {openMenu === item.label && (
                  <div className="ee-drop border-t border-primary/20 bg-bg">
                    <DropPanel item={item} onPick={() => setOpenMenu(null)} />
                  </div>
                )}
              </Fragment>
            ) : (
              <NavItem
                key={item.href}
                href={item.href}
                className={item.href === "/dollar" ? "ee-month" : "px-3 py-1.5 text-dim hover:text-primary"}
              >
                {item.label}
              </NavItem>
            ),
          )}
        </nav>

        <nav
          id="mobile-nav"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              setOpen(false);
              setOpenMenu(null);
            }
          }}
          aria-label="Site"
          className={
            open
              ? "max-h-[min(70dvh,36rem)] overflow-y-auto border-t border-primary/12 bg-bg px-[6vw] py-5 md:hidden"
              : "hidden md:hidden"
          }
        >
          <div className="mx-auto flex max-w-md flex-col">
            {primaryNav.map((item) =>
              "groups" in item ? (
                <div key={item.label} className="border-b border-primary/10 pb-2">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3 text-left text-[14px] text-primary"
                    aria-expanded={openMenu === item.label}
                    onClick={() => setOpenMenu((cur) => (cur === item.label ? null : item.label))}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden className="text-dim">
                      {openMenu === item.label ? "–" : "+"}
                    </span>
                  </button>
                  {openMenu === item.label ? <DropPanel item={item} onPick={() => setOpen(false)} /> : null}
                </div>
              ) : (
                <NavItem
                  key={item.href}
                  href={item.href}
                  className={
                    item.href === "/dollar"
                      ? "ee-month"
                      : "block border-b border-primary/10 py-3 text-[14px] text-fg hover:text-primary"
                  }
                >
                  {item.label}
                </NavItem>
              ),
            )}
          </div>
        </nav>
      </header>

      <div tabIndex={-1} id="main" className="relative z-10">
        {children}
        {/^\/dollar\/?$/.test(pathname) && (
          <aside aria-labelledby="next-inspection" className="mx-auto max-w-3xl border-t border-primary/20 px-6 py-10">
            <h2 id="next-inspection" className="font-brand text-3xl font-bold text-fg">
              Would you let the dog out next Sunday?
            </h2>
            <p className="my-4 leading-relaxed">
              Last Sunday the gate latched ten times. Next Sunday I try it again. If it still
              works, we know. If it misses, I just found the problem before the dog did.
              Either way, that inspection can earn its own XP for what we learned.
              You fixed one hinge. We keep every reading.
            </p>
            <a href="/demo/run-a-claim/#inspection" className="font-bold text-primary underline">
              Try both outcomes
            </a>
          </aside>
        )}
      </div>

      <footer className="no-print relative z-10 flex flex-wrap justify-between gap-3 border-t border-primary/12 px-[8vw] py-9 text-[11px] tracking-[0.12em] text-faint">
        <div>
          © {site.year} {site.name.toUpperCase()} · {site.person}
        </div>
        <div className="flex gap-5">
          <Link to="/how-it-runs" className="uppercase hover:text-primary">
            How it runs
          </Link>
          {!focusedPage && (
            <Link to="/unstoppable" className="uppercase hover:text-primary">
              Unstoppable
            </Link>
          )}
          <Link to="/about" className="uppercase hover:text-primary">
            About
          </Link>
        </div>
        <div className="lowercase">{site.tagline.toLowerCase()}</div>
        <nav aria-label="Explore" className="flex w-full flex-wrap gap-x-6 gap-y-3 pt-3 text-sm tracking-normal text-primary">
          <Link to="/dollar">The dollar</Link>
          <Link to="/music">Music</Link>
          <a href="/house/">Field guides</a>
          <a href="/demo/">Demos</a>
          <a href="/notebook/">Engine map</a>
        </nav>
        <nav aria-label="Profiles" className="flex w-full flex-wrap gap-x-5 gap-y-3 pt-2 text-sm tracking-normal text-dim">
          {socials.map(({ href, label }) => (
            <a href={href} key={href} className="hover:text-primary hover:underline">{label}</a>
          ))}
        </nav>
      </footer>
    </div>
  );
}

function DropTrigger({
  label,
  open,
  onToggle,
  desktop,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  desktop?: boolean;
}) {
  return (
    <button
      type="button"
      className={cn(
        "px-3 py-1.5 tracking-[0.18em] uppercase",
        open ? "text-primary" : "text-dim hover:text-primary",
      )}
      aria-expanded={open}
      onClick={onToggle}
    >
      {label}
      {desktop ? (
        <span aria-hidden className="ml-1 text-[9px]">
          {open ? "▴" : "▾"}
        </span>
      ) : null}
    </button>
  );
}

function DropPanel({ item, onPick }: { item: Extract<NavItem, { groups: unknown }>; onPick: () => void }) {
  return (
    <div
      className="ee-columns"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) onPick();
      }}
    >
      {item.groups.map((group) => (
        <div key={group.title}>
          <p>{group.title}</p>
          <ul aria-label={group.title}>
            {group.links.map(({ href, label }) => (
              <li key={href}>
                <NavItem href={href} className="ee-destination">
                  {label}
                  {href.endsWith(".pdf") && !label.includes("(PDF)") && <small>PDF</small>}
                </NavItem>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// End of Dec 23 in Chicago. The organizer lists the round date without an hour.
const hideVoteAt = Date.parse("2026-12-31T00:00:00-06:00");
function VoteBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function sync() {
      setVisible(Date.now() < hideVoteAt);
    }
    sync();
    const remaining = hideVoteAt - Date.now();
    if (remaining <= 0) return;
    const timer = window.setTimeout(sync, remaining);
    window.addEventListener("pageshow", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  if (!visible) return null;
  return (
    <a className="ee-sidequest no-print" href="https://unstoppable-project.org/2026/randall-997d">
      <span>
        <b>Side quest</b> Unstoppable Project · Currently 3rd in his group
      </span>
      <strong>Top 15 voting ends December 30, 2026. Vote free →</strong>
    </a>
  );
}

function NavItem({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (isHashLink(href)) {
    const hash = href.replace(/^\/?#/, "");
    return (
      <Link to="/" hash={hash} className={cn(className)}>
        {children}
      </Link>
    );
  }
  if (href.endsWith(".pdf") || href === "/notebook/" || href === "/demo/" || href === "/house/")
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(className)}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={cn(className)}>
      {children}
    </Link>
  );
}
