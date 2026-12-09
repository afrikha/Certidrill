import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import type { Root } from "mdast";
import { youTubeVideoId } from "@/lib/youtube";

const parser = unified().use(remarkParse).use(remarkGfm);

/**
 * The YouTube videos a Markdown text links to, read as the rendering reads
 * it (lib/markdown.ts): links, bare addresses that GFM turns into links
 * (www.youtube.com/… included) and reference definitions. A superset of its
 * players: a link in a sentence counts too.
 */
export function youTubeVideoIds(markdown: string): string[] {
  const ids = new Set<string>();
  visit(parser.parse(markdown) as Root, (node) => {
    if (node.type !== "link" && node.type !== "definition") return;
    const id = youTubeVideoId(node.url);
    if (id) ids.add(id);
  });
  return [...ids];
}
