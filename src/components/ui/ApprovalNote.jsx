/**
 * Lists content that still needs your approval. Renders only during development
 * (npm run dev), so placeholders never appear on the live site.
 */
export default function ApprovalNote({ items }) {
  if (!import.meta.env.DEV || !items?.length) return null
  return (
    <aside className="mt-4 rounded-xl border border-dashed border-signal bg-signal/10 p-4 text-sm">
      <p className="font-semibold">Needs your approval (visible in development only)</p>
      <ul className="mt-1 list-disc pl-5 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  )
}
