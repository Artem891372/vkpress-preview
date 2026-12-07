import type { Metadata } from "next";
import { PageHeading } from "@/components/admin/AdminUI";
import { ChannelsClient } from "./ChannelsClient";

export const metadata: Metadata = { title: "Каналы" };

export default function ChannelsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Дистрибуция"
        title="Каналы и доставка"
        description="Один материал — несколько площадок. Редактор публикует на сайте, система сама готовит формат под каждый канал и ведёт журнал доставки."
      />
      <ChannelsClient />
    </>
  );
}
