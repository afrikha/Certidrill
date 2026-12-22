-- Variants of an address at the mail services with sub-addresses (lib/security/email-identity.ts):
-- the same expression as MAILBOX_KEY_SQL, indexed so that a sign-up does not scan every account.
-- Not in schema.prisma (Prisma has no expression indexes); keep it identical to MAILBOX_KEY_SQL.
CREATE INDEX "user_mailbox_key" ON "user" ((CASE
  WHEN split_part(lower("email"), '@', 2) IN ('gmail.com', 'googlemail.com')
    THEN replace(split_part(split_part(lower("email"), '@', 1), '+', 1), '.', '') || '@gmail.com'
  WHEN split_part(lower("email"), '@', 2) IN ('outlook.com', 'outlook.fr', 'hotmail.com', 'hotmail.fr', 'live.com', 'live.fr', 'msn.com', 'icloud.com', 'me.com', 'mac.com', 'proton.me', 'protonmail.com', 'pm.me', 'fastmail.com')
    THEN split_part(split_part(lower("email"), '@', 1), '+', 1) || '@' || split_part(lower("email"), '@', 2)
END));
