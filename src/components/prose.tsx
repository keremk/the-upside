import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import { ExternalLink } from "./external-link.tsx";

const components: Components = {
  a: ({ href, children }) =>
    href ? <ExternalLink href={href}>{children}</ExternalLink> : <span>{children}</span>,
  h1: ({ children }) => <h2>{children}</h2>,
};

export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="prose">
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}
