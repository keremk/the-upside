import { formatDate } from "../lib/dates.ts";
import { profileFor } from "../lib/profiles.ts";
import type { Source } from "../lib/schema.ts";
import { ExternalLink } from "./external-link.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

/** `pulledUrl` is the post already quoted in the story: its entry keeps the link but not the repeated text. */
export function SourceList({ sources, pulledUrl }: { sources: readonly Source[]; pulledUrl?: string }) {
  return (
    <ol className="source-list">
      {sources.map((source) => (
        <li key={`${source.type}-${source.url}`}>
          {source.type === "x" ? (
            <XCard source={source} showText={source.url !== pulledUrl} />
          ) : (
            <Citation source={source} />
          )}
        </li>
      ))}
    </ol>
  );
}

function XCard({ source, showText }: { source: Extract<Source, { type: "x" }>; showText: boolean }) {
  const post = /\/status\/\d+/.test(source.url);
  const avatar = profileFor(source.handle)?.avatar;
  return (
    <article className="clipping">
      <div className="clip-top">
        {avatar ? (
          <img className="avatar" {...imgAttrs(avatar, SIZES.avatar)} alt="" loading="lazy" />
        ) : (
          <span className="avatar avatar-fallback" aria-hidden="true">
            {source.name.slice(0, 1)}
          </span>
        )}
        <div>
          <p className="source-kicker">{post ? "Post on X" : "Account on X"}</p>
          <h3>
            {source.name} <ExternalLink href={`https://x.com/${source.handle}`} what="person">
              @{source.handle}
            </ExternalLink>
          </h3>
        </div>
      </div>
      {source.text && showText ? <blockquote>{source.text}</blockquote> : null}
      <p className="source-byline">
        {source.posted ? <span>{formatDate(source.posted)}. </span> : null}
        <ExternalLink href={source.url} what="source" sourceType="x">
          {post ? "Read the post" : "Open the account"}
        </ExternalLink>
      </p>
    </article>
  );
}

function Citation({ source }: { source: Exclude<Source, { type: "x" }> }) {
  const label = source.type === "paper" ? "Paper" : source.type === "blog" ? "Blog post" : "Source";
  const byline = [source.author, "publication" in source ? source.publication : undefined].filter(Boolean).join(" · ");
  return (
    <article className="citation">
      <p className="source-kicker">{label}</p>
      <h3>
        <ExternalLink href={source.url} what="source" sourceType={source.type}>
          {source.title}
        </ExternalLink>
      </h3>
      {byline ? <p className="source-byline">{byline}</p> : null}
    </article>
  );
}
