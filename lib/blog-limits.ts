import { BLOG_SLUG_MAX } from "@/lib/i18n/routing";

/** Sizes of a blog post's fields (lib/blog.ts), checked by the server and shown by the form. */
export const BLOG_LIMITS = { slug: BLOG_SLUG_MAX, title: 120, description: 300, body: 100_000, certifications: 10 } as const;
