import type { Metadata } from "next"
import QaSheet from "./QaSheet"

export const metadata: Metadata = { title: "QA", robots: { index: false, follow: false } }

export default function Page() {
  return <QaSheet />
}
