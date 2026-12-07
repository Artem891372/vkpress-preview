import type { Metadata } from "next";
import { EditorClient } from "./EditorClient";

export const metadata: Metadata = { title: "Редактор материала" };

export default function EditorPage() {
  return <EditorClient />;
}
