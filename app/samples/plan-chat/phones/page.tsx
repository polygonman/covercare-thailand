export const metadata = { robots: { index: false, follow: false } }
export default function P() {
  return <div style={{ display: "flex", gap: 12 }}>{[375, 393, 440].map((w) => <iframe key={w} src="/samples/plan-chat" width={w} height={900} title={String(w)} />)}</div>
}
