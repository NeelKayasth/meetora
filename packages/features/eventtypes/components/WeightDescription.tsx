import type { TFunction } from "i18next";

export default function WeightDescription({ t }: { t: TFunction }) {
  return <>{t("weights_description")}</>;
}
