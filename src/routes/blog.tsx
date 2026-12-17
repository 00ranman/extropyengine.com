import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog: Extropy Engine LLC" },
      {
        name: "description",
        content:
          "The Extropy Engine LLC blog, published on Skip and mirrored here live from its RSS feed: the protocol, the build, and good news with receipts.",
      },
    ],
    links: [
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Extropy Engine LLC Blog",
        href: "https://helloskip.com/b/Sz5KJqpJLIdnCh2lZckH/blog/feed.xml",
      },
    ],
  }),
  component: BlogPage,
});

const FEED_URL = "https://helloskip.com/b/Sz5KJqpJLIdnCh2lZckH/blog/feed.xml";
const SKIP_BLOG_URL = "https://helloskip.com/b/extropy-engine-llc/blog";
const MEDIA_NS = "http://search.yahoo.com/mrss/";

type Post = {
  title: string;
  link: string;
  pubDate: string;
  excerpt: string;
  image: string | null;
};

function childText(item: Element, tag: string): string {
  return item.getElementsByTagName(tag)[0]?.textContent?.trim() ?? "";
}

function mediaImage(item: Element): string | null {
  for (const tag of ["content", "thumbnail"]) {
    const el =
      item.getElementsByTagNameNS(MEDIA_NS, tag)[0] ??
      item.getElementsByTagName(`media:${tag}`)[0];
    const url = el?.getAttribute("url");
    if (url) return url;
  }
  return null;
}

function toExcerpt(rawHtml: string): string {
  const doc = new DOMParser().parseFromString(rawHtml, "text/html");
  const text = (doc.body.textContent ?? "").replace(/\s+/g, " ").trim();
  if (text.length <= 300) return text;
  const cut = text.slice(0, 300);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : 300).trimEnd()}…`;
}

function parseFeed(xml: string): Post[] {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  return Array.from(doc.getElementsByTagName("item")).map((item) => ({
    title: childText(item, "title"),
    link: childText(item, "link"),
    pubDate: childText(item, "pubDate"),
    excerpt: toExcerpt(childText(item, "description")),
    image: mediaImage(item),
  }));
}

function PostCard({ post }: { post: Post }) {
  const date = post.pubDate
    ? new Date(post.pubDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";
  return (
    <li>
      <a
        href={post.link}
        target="_blank"
        rel="noreferrer"
        className="block border border-primary/16 px-4 py-4 transition-colors hover:border-primary/50"
      >
        {post.image ? (
          <img
            src={post.image}
            alt=""
            className="mb-4 w-full border border-primary/16"
            loading="lazy"
          />
        ) : null}
        {date ? (
          <div className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">{date}</div>
        ) : null}
        <h3 className="font-display mt-1 text-lg tracking-[0.03em] text-fg">{post.title}</h3>
        {post.excerpt ? <p className="mt-2 text-sm leading-relaxed">{post.excerpt}</p> : null}
        <span className="mt-3 inline-block font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
          Read on Skip →
        </span>
      </a>
    </li>
  );
}

function BlogPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(FEED_URL, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error(`Feed request failed: ${r.status}`);
        return r.text();
      })
      .then((xml) => setPosts(parseFeed(xml)))
      .catch(() => setFailed(true));
  }, []);

  return (
    <EssayLayout backTo="/" backLabel="Home" kicker="Skip" title="Blog">
      <p>
        Written and published on Skip, mirrored here straight from the feed, so a new post shows
        up on this page the moment it goes live over there. No republishing step, nothing to go
        stale.
      </p>

      {failed ? (
        <p>
          The feed did not answer. The posts themselves live on Skip:{" "}
          <a href={SKIP_BLOG_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            helloskip.com/b/extropy-engine-llc/blog
          </a>
          .
        </p>
      ) : posts === null ? (
        <p className="text-sm text-dim">Loading the posts…</p>
      ) : posts.length === 0 ? (
        <p>
          Nothing on the feed yet. The blog lives on Skip:{" "}
          <a href={SKIP_BLOG_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            helloskip.com/b/extropy-engine-llc/blog
          </a>
          .
        </p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.link} post={post} />
          ))}
        </ul>
      )}
    </EssayLayout>
  );
}
