import type { Metadata } from "next";
import { PageHeading } from "@/components/admin/AdminUI";
import { AiClient } from "./AiClient";

export const metadata: Metadata = { title: "AI-редактор" };

export default function AiPage() {
  return (
    <>
      <PageHeading
        eyebrow="Задел на будущее"
        title="AI-редактор"
        description="Помощник для рутины: заголовки, описания, выжимки, теги и адаптация текста под каналы. Решения принимает редактор, AI готовит черновик."
      />
      <AiClient />
    </>
  );
}
