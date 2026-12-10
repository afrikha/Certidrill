/**
 * The size limit of a CSV import, shared by the form and the server action.
 * It stays below Next's limit on a server action's body (1 MB by default,
 * that is 1,048,576 bytes): the form checks it before sending, so a larger
 * file gets the import's own message rather than Next's error.
 */
export const CSV_MAX_BYTES = 1_000_000;
