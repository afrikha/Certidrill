"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { setRenewalAction, type RenewalState } from "@/lib/actions/subscriptions";
import { Button } from "@/components/ui/button";

/**
 * Cancelling a subscription (one click, then a confirmation: Code de la
 * consommation, art. L215-1-1), or undoing the cancellation while the month
 * paid runs. The page shows the new state once the server has applied it.
 */
export function SubscriptionRenewal({ subscriptionId, cancelled, certification, endsOn }: Readonly<{ subscriptionId: string; cancelled: boolean; certification: string; endsOn: string | null }>) {
  const t = useTranslations("billing");
  const [state, action, pending] = useActionState<RenewalState, FormData>(setRenewalAction, undefined);
  const [confirming, setConfirming] = useState(false);
  const error = state?.error ? <p role="alert" className="w-full text-sm text-danger">{t(`renewalError_${state.error}`)}</p> : null;

  if (cancelled) {
    return (
      <form action={action} className="flex flex-wrap items-center gap-3" data-testid="subscription-resume">
        <input type="hidden" name="subscriptionId" value={subscriptionId} />
        <input type="hidden" name="renew" value="true" />
        <Button type="submit" variant="secondary" disabled={pending}>
          {t("resume")}
          <span className="sr-only"> — {certification}</span>
        </Button>
        {error}
      </form>
    );
  }
  if (!confirming) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="ghost" className="text-danger underline" onClick={() => setConfirming(true)} data-testid="subscription-cancel">
          {t("cancelSubscription")}
          <span className="sr-only"> — {certification}</span>
        </Button>
        {error}
      </div>
    );
  }
  return (
    <form action={action} className="w-full space-y-3 rounded-lg border border-danger/40 bg-danger/5 p-4" data-testid="subscription-confirm">
      <input type="hidden" name="subscriptionId" value={subscriptionId} />
      <input type="hidden" name="renew" value="false" />
      <p className="text-sm" role="status">{endsOn ? t("cancelConfirmText", { certification, date: endsOn }) : t("cancelConfirmTextNoDate", { certification })}</p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="danger" disabled={pending}>{t("cancelConfirm")}</Button>
        <Button type="button" variant="secondary" onClick={() => setConfirming(false)} disabled={pending}>{t("cancelKeep")}</Button>
      </div>
      {error}
    </form>
  );
}
