import type { Metadata } from "next"
import PlanChatSample from "./PlanChatSample"

export const metadata: Metadata = {
  title: "ตัวอย่างตอบแชตจากหน้าแผน",
  robots: { index: false, follow: false },
}

export default function Page() {
  return <PlanChatSample />
}
