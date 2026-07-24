"use client";

import { useLocale } from "@meetora/lib/hooks/useLocale";
import { Alert } from "@meetora/ui/components/alert";

export default function Error() {
  const { t } = useLocale();
  return <Alert severity="error" title={t("something_went_wrong")} />;
}
