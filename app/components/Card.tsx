export default function Card({
  title,
  children,
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <div
      className="
        bg-white dark:bg-slate-800
        rounded-2xl p-6 shadow-sm
        border border-slate-100 dark:border-slate-700
        transition-colors
      "
    >
      {title && (
        <h2 className="text-lg font-semibold mb-4">
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}
