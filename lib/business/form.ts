/** What the quote form (client) and its server action share, without server code. */

/** The field people never see (out of sight, out of the tab order) and robots fill in. */
export const HONEYPOT = "website";
/** The durations offered in the form; "other" is said in the message. */
export const QUOTE_DURATIONS = ["3", "6", "12", "other"] as const;
export const QUOTE_MESSAGE_MAX = 2000;
