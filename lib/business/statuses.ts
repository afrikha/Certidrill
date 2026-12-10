import type { QuoteStatus } from "@prisma/client";

/** The statuses of a quote request, in their order (shared with the admin form, without server code). */
export const QUOTE_STATUSES = ["new", "contacted", "won", "lost"] as const satisfies readonly QuoteStatus[];
