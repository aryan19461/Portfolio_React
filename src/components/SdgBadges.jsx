import { goals as goalDetails } from '../data/sdgs'

export default function SdgBadges({ goals = [] }) {
  if (!goals.length) return null
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {goals.filter((goal) => goalDetails[goal]).map((goal) => (
        <a key={goal} href={`#sdg-${goal}`} title={goalDetails[goal].title}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/60 px-2.5 py-1 text-xs font-medium text-slate-100 hover:border-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: goalDetails[goal].color }} />
          SDG {goal}
        </a>
      ))}
    </div>
  )
}
