/**
 * Checks the structured data of a public page against the properties Google
 * requires (or recommends) for its rich results: BreadcrumbList, FAQPage and
 * Course (developers.google.com/search/docs/appearance/structured-data). Used
 * by the tests and by the check of the certification pages
 * (tools/check-cert-pages.ts). Returns the problems found, none when valid.
 */
type Node = Record<string, unknown>;

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const isUrl = (v: unknown) => isText(v) && /^(https?:\/\/[^\s]+|\/[^\s]*)$/.test(v);
const asNode = (v: unknown): Node | null => (v && typeof v === "object" && !Array.isArray(v) ? (v as Node) : null);

/** The nodes of a JSON-LD document: its @graph, or the document itself. */
export function structuredNodes(doc: unknown): Node[] {
  const root = asNode(doc);
  if (!root) return [];
  const graph = root["@graph"];
  if (!Array.isArray(graph)) return [root];
  return graph.flatMap((n: unknown) => {
    const node = asNode(n);
    return node ? [node] : [];
  });
}

function breadcrumb(node: Node): string[] {
  const items = node.itemListElement;
  if (!Array.isArray(items) || items.length < 2) return ["BreadcrumbList: at least 2 items"];
  return items.flatMap((raw, i) => {
    const item = asNode(raw);
    const problems: string[] = [];
    if (item?.["@type"] !== "ListItem") problems.push(`BreadcrumbList item ${i + 1}: not a ListItem`);
    if (item?.position !== i + 1) problems.push(`BreadcrumbList item ${i + 1}: position ${String(item?.position)}`);
    if (!isText(item?.name)) problems.push(`BreadcrumbList item ${i + 1}: no name`);
    // The last item may omit its URL (the page itself); ours never does.
    if (!isUrl(item?.item)) problems.push(`BreadcrumbList item ${i + 1}: no URL`);
    return problems;
  });
}

function faqPage(node: Node): string[] {
  const questions = node.mainEntity;
  if (!Array.isArray(questions) || questions.length === 0) return ["FAQPage: no question"];
  return questions.flatMap((raw, i) => {
    const q = asNode(raw);
    const answer = asNode(q?.acceptedAnswer);
    const problems: string[] = [];
    if (q?.["@type"] !== "Question" || !isText(q.name)) problems.push(`FAQPage question ${i + 1}: no Question name`);
    if (answer?.["@type"] !== "Answer" || !isText(answer.text)) problems.push(`FAQPage question ${i + 1}: no Answer text`);
    return problems;
  });
}

function course(node: Node, byId: Map<string, Node>): string[] {
  const problems: string[] = [];
  if (!isText(node.name)) problems.push("Course: no name");
  if (!isText(node.description)) problems.push("Course: no description");
  const providerRef = asNode(node.provider);
  const provider = providerRef && isText(providerRef["@id"]) ? byId.get(providerRef["@id"]) : providerRef;
  if (!provider || provider["@type"] !== "Organization" || !isText(provider.name)) problems.push("Course: no provider Organization with a name");
  if (!isText(node.inLanguage)) problems.push("Course: no inLanguage");
  const instances = Array.isArray(node.hasCourseInstance) ? node.hasCourseInstance : [node.hasCourseInstance];
  const instance = asNode(instances[0]);
  if (instance?.["@type"] !== "CourseInstance") problems.push("Course: no hasCourseInstance");
  else {
    if (!isText(instance.courseMode)) problems.push("CourseInstance: no courseMode");
    if (!isText(instance.courseWorkload) && !asNode(instance.courseSchedule)) problems.push("CourseInstance: no courseWorkload nor courseSchedule");
    else if (isText(instance.courseWorkload) && !/^P(T(?=\d)(\d+H)?(\d+M)?)$/.test(instance.courseWorkload)) problems.push(`CourseInstance: courseWorkload ${instance.courseWorkload} is not an ISO 8601 duration`);
  }
  const offers = asNode(node.offers);
  if (offers) {
    if (offers["@type"] !== "Offer") problems.push("Course offers: not an Offer");
    if (!["Free", "Partially Free", "Subscription", "Paid"].includes(String(offers.category))) problems.push(`Course offers: category ${String(offers.category)}`);
    if (!/^\d+(\.\d{1,2})?$/.test(String(offers.price))) problems.push(`Course offers: price ${String(offers.price)}`);
    if (!/^[A-Z]{3}$/.test(String(offers.priceCurrency))) problems.push(`Course offers: priceCurrency ${String(offers.priceCurrency)}`);
  }
  return problems;
}

/** The problems of a JSON-LD document; `expect` lists the types it must contain. */
export function checkStructuredData(doc: unknown, expect: readonly string[] = []): string[] {
  const root = asNode(doc);
  if (root?.["@context"] !== "https://schema.org") return ["no @context https://schema.org"];
  const nodes = structuredNodes(doc);
  const byId = new Map(nodes.filter((n) => isText(n["@id"])).map((n) => [n["@id"] as string, n]));
  const problems = expect.filter((type) => !nodes.some((n) => n["@type"] === type)).map((type) => `no ${type}`);
  for (const node of nodes) {
    if (node["@type"] === "BreadcrumbList") problems.push(...breadcrumb(node));
    if (node["@type"] === "FAQPage") problems.push(...faqPage(node));
    if (node["@type"] === "Course") problems.push(...course(node, byId));
    // No rating nor review without real ones (Google penalises self-serving reviews).
    if (node["@type"] === "AggregateRating" || node["@type"] === "Review" || "aggregateRating" in node || "review" in node) problems.push(`${String(node["@type"])}: rating or review`);
  }
  return problems;
}
