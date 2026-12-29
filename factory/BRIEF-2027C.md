# Certidrill content factory — second series of questions for banks that are too small

Read `BRIEF.md`, `BRIEF-EN-ONLY.md` and `BRIEF-2027B.md` first (PSM I: `BRIEF-ORIGINAL.md` instead of 2027B): every rule applies, with these additions. The purpose of this series: ten mock exams in a row without a repeated question. A question that a candidate would recognize from an earlier exam is therefore worthless, even if no word is the same.

1. **You are the only writer of your objectives.** Start with `python3 factory/stems.py <cert> <objective> [...]`: it prints every question already written on them, bank and chapter quizzes, with its answer. Read it all. Then read the chapter sections of these objectives in `content/<cert>/course/chapters/`.
2. **Plan before you write.** In your work directory, list for each objective the decisions or facts already tested, then a line for each new question: the deciding fact, the right answer, and the nearest existing question. Two lines with the same decision and the same reason: change one. Changing the sector, the names or the figures doesn't make a new question.
3. **Where new questions come from**: a fact of the objective that nobody has tested; the reverse situation, where the usual answer is wrong; another moment (before, during, after); another role; another approach; a consequence two steps later; two rules that meet; a figure, a table, an output or a short document to read. Vary the final question too (first, next, best explanation, what is missing, which finding matters most, what the result will be).
4. **Never pad.** If an objective is used up, write fewer questions and say so in the report, with the number missing. A shorter batch is a good result; a disguised repetition isn't.
5. **One defensible answer.** In the first series, about 3 % of the stems needed a correction for one of these reasons. Check each one before you deliver:
   - an option is wrong only because of a fact that the stem doesn't give: add the fact;
   - the vendor documents several ways of doing it, and the question treats one as the only one;
   - the right answer is to act, but the stem doesn't give the cause;
   - the stem says what was done, but not that it was complete, or by whom;
   - a wrong option rests on "not mentioned in the page": the documentation must contradict it.
6. **Results are computed, not estimated.** Every calculation, date, number of rows or schedule is redone with a small script in your work directory. For code and SQL that you can't run, follow the documentation line by line, and list the question in the report under "deduced results".
7. **Stems of 70 words at most** (code, tables and bullet lists not counted), and the difficulty mix of the task, easy questions included.
8. **Balance**: the right answer is spread evenly over the positions, and it isn't the longest option more often than one time in four.
9. Finish with the check of the task, `python3 factory/dups.py <cert> 0.6 40` and `python3 factory/dups.py <cert> 0.25 60 | grep -A3 <your prefix>`; compare the closest pairs by meaning.
10. Don't change any existing question, chapter or quiz. If you find an error in one, write it in the report. Don't use git. Delete your work directory at the end.
11. Hand back in five lines at most: number of questions written and missing, validator result, doubts that a person must settle, sites that refused.
12. **Rule 19, stricter for management and audit exams (CISA, CISM, PMP).** Two CISA batches of this series were right to 100 % and still failed: a reader who saw only the options found 75 to 80 % of the answers. The reason was always the same: the right option was the only recognized good practice (least privilege, allow list, a vault for secrets, a contact for reports, an answer to the cause), next to three weak, partial or absurd ones. So, in at least two questions out of three:
   - two of the three wrong options are good practices too, as attractive as the right one when the stem is hidden, and the stem gives the fact that rules each of them out (already in place, doesn't reach the cause that was found, forbidden by a constraint, too late, somebody else's decision);
   - or the stem makes a measure right that looks less good than the others (wait, accept, do nothing more, keep the old way until a date).
   Before you deliver, hide the stems and answer your own questions from the options alone, one by one. Rewrite each question that you find for a reason other than luck, until you find fewer than six out of ten.
13. `shuffle: false`, when the order of the options matters, is written at the root of the file, before `body:`. Under `body`, it is ignored without a message.
