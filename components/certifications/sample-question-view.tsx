"use client";

import type { PublicQuestion } from "@/lib/questions/public";
import { QuestionView } from "@/components/questions/question-view";

/** A sample question of a public page, as in an exam, read-only (no answer to give). */
export function SampleQuestionView({ question }: Readonly<{ question: PublicQuestion }>) {
  return <QuestionView question={question} response={null} onChange={() => undefined} disabled />;
}
