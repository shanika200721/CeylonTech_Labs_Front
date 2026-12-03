import { useMemo } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";

export default function MarkdownView({ content }) {
  const html = useMemo(() => (content ? DOMPurify.sanitize(marked.parse(content)) : ""), [content]);

  return <div className="markdown-body" dangerouslySetInnerHTML={{ __html: html }} />;
}
