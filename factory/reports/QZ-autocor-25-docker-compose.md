# QZ-autocor-25-docker-compose — end-of-chapter quiz, AUTOCOR chapter 25

`content/autocor/quizzes/25-docker-compose.yaml`: 10 questions, `draft`, English only, all for objective 2.5.1. `npx tsx factory/check-quiz.ts autocor 25-docker-compose` → 0 problem(s), 0 warning(s).

Types: 1–5 single ×4, multi ×1 (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 ordering, 9 multi (two), 10 multi (three), all difficulty 3.

## Decisions tested, compared with the mock-exam batch 2e

- New: `up --wait` against `docker compose wait` (3), reading the long port syntax of `docker compose config` (4), keeping an old hostname after a service rename (5), joining the network of another Compose project (7), data "lost" after the project folder is renamed (9).
- Closest pairs, to compare in review: 1 and `autocor-2e-ports-reach` / `autocor-2e-container-port`; 2 and `autocor-2e-bind-ro`; 8 and `autocor-2e-order-start` (8 is a timeline of events: project network, link without readiness, healthcheck, external network never created); 10 and `autocor-2e-loopback-publish` / `autocor-2e-links-implicit` (10 combines them in one file).
- Inside the quiz, 7 and 9 both use `external: true` with `name`, once for a network and once for a volume.

## Verified

- Pages of docs.docker.com fetched on 2026-12-22; titles are the page H1.
- Every Compose exhibit, and the changes proposed in questions 4, 5, 7 and 9 that edit a file, were run through `docker compose config` (v5.7.1), with dummy images where the image lines are omitted. The output in question 4 is reproduced from that command. Wrong options that are invalid files fail as explained (`service "api" depends on undefined service "db"`, `invalid IP address`).

## Not verified by execution

- No container was started. Start order, waiting for a healthcheck, failure on a missing external network or volume, and name resolution between projects rest on the documentation.
- Question 8: the creation of the project network before the containers comes from the sequence listed in "Networking in Compose".
- Question 9: the `docker volume ls` exhibit follows the usual two-column layout (DRIVER, VOLUME NAME); it was not reproduced. No answer depends on the layout.
- Question 2, option c: that a container path alone gives an anonymous volume comes from the chapter and the check by Q-autocor-2e, not from an explicit sentence of the specification.

## Chapter and mock-exam questions

No error found in chapter 25 or in the batch 2e questions.
