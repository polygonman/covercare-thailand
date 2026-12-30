"use client"

import { useState } from "react"
import PlanQuoteStarter from "@/components/PlanQuoteStarter"
import { REPLY_PLANS, autoReplies, healthMessage, visitorMessage, type PlanPick } from "@/lib/planReply"

// Review page for Tonkla. It shows the messages and can't send any of them.
export default function PlanChatSample() {
  const [pick, setPick] = useState<PlanPick>({ planId: "mdc8", age: 35, gender: "m" })
  const replies = autoReplies(pick) ?? []

  return (
    <main lang="th" className="min-h-screen px-4 py-8" style={{ background: "var(--ink-50)" }}>
      <div className="max-w-[980px] mx-auto grid lg:grid-cols-2 gap-8 items-start">
        <section className="min-w-0 flex flex-col gap-4">
          <h1 className="text-2xl font-black text-navy-950">ลองเป็นลูกค้าที่กดแผน</h1>
          <p className="text-base text-ink-700">เลือกแผน อายุ และเพศ แล้วดูว่าแชตจะขึ้นอะไรบ้าง หน้านี้ไม่ส่งข้อความหาใครเอง</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(REPLY_PLANS).map(([id, p]) => (
              <button
                key={id}
                type="button"
                aria-pressed={pick.planId === id}
                onClick={() => setPick({ ...pick, planId: id })}
                className="min-h-11 px-4 rounded-xl text-sm font-semibold cursor-pointer"
                style={pick.planId === id
                  ? { background: "var(--navy-700)", color: "#fff", border: "1px solid var(--navy-700)" }
                  : { background: "#fff", color: "var(--navy-800)", border: "1px solid var(--ink-300)" }}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div lang="en">
            <PlanQuoteStarter planId={pick.planId} source="sample_plan_chat" onChange={setPick} />
          </div>
          <p className="text-sm text-ink-600">ปุ่มสีเขียวจะเปิด WhatsApp ของคุณเอง พร้อมข้อความที่ลูกค้าจะส่ง ตอนนี้ระบบตอบอัตโนมัติยังปิดอยู่</p>
        </section>

        <section className="min-w-0 rounded-3xl p-4 flex flex-col gap-3" style={{ background: "#EFE7DD" }}>
          <Note>ลูกค้ากดปุ่มแล้วส่ง</Note>
          <Bubble mine={false}>{visitorMessage(pick)}</Bubble>
          <Note>ระบบตอบทันที 2 ข้อความ</Note>
          {replies.map((r) => <Bubble key={r.slice(0, 40)} mine>{r}</Bubble>)}
          <Note>หลังลูกค้าตอบ 4 ข้อ คุณกดส่งเอง</Note>
          <Bubble mine>{healthMessage()}</Bubble>
        </section>
      </div>
    </main>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="self-center text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#fff", color: "var(--ink-700)" }}>{children}</p>
}

function Bubble({ mine, children }: { mine: boolean; children: string }) {
  return (
    <div
      lang="en"
      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[15px] whitespace-pre-wrap break-words ${mine ? "self-end" : "self-start"}`}
      style={{ background: mine ? "#D9FDD3" : "#fff", color: "#111B21", lineHeight: 1.45 }}
    >
      {children.split(/\*(.+?)\*/g).map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}
    </div>
  )
}
