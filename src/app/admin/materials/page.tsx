import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/admin/AdminUI";
import { PlusIcon } from "@/components/admin/AdminIcons";
import { MaterialsClient } from "./MaterialsClient";

export const metadata: Metadata = { title: "Материалы" };

export default function MaterialsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Контент"
        title="Материалы"
        description="Единая очередь публикаций: черновики, проверка, расписание и архив. В рабочей версии — массовые действия, фильтры по автору и разделу, история версий."
        actions={
          <Link href="/admin/editor" className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-brand px-3 text-[11px] font-bold text-white transition hover:bg-brand-dark">
            <PlusIcon className="h-3.5 w-3.5" /> Новый материал
          </Link>
        }
      />
      <MaterialsClient />
    </>
  );
}
