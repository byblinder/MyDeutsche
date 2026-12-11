"use client";

import PageHeader from "@/components/PageHeader";
import { useT } from "@/components/LanguageProvider";

type Section = "situations" | "cards" | "pronunciation" | "review" | "lessons";

/** PageHeader with its three texts taken from the active language. */
export default function SectionHeader({ section }: { section: Section }) {
  const { t } = useT();
  return (
    <PageHeader
      eyebrow={t(`header.${section}.eyebrow`)}
      title={t(`header.${section}.title`)}
      subtitle={t(`header.${section}.subtitle`)}
    />
  );
}
