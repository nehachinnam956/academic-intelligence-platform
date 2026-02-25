import { motion } from 'framer-motion'

export default function StatCard({
  title,
  value,
  accent = 'text-indigo-600',
}: {
  title: string
  value: string | number
  accent?: string
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className="
        bg-white dark:bg-slate-800
        rounded-2xl p-5 shadow-sm
        border border-slate-100 dark:border-slate-700
        transition-colors
      "
    >
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
        {title}
      </p>
      <p className={`text-3xl font-bold ${accent}`}>
        {value}
      </p>
    </motion.div>
  )
}
