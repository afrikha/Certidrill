/** The answers to the e-mail of the day after the exam (spec C), shared with the page that records them. */
export const FOLLOWUP_ANSWERS = ["passed", "failed", "not_taken"] as const;
export type FollowUpAnswer = (typeof FOLLOWUP_ANSWERS)[number];
