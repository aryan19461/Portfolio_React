import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, ShieldCheck, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { fadeUp, stagger } from '../lib/animations'
import { goals, initiatives } from '../data/sdgs'

const icons = { 4: BookOpen, 9: Lightbulb, 16: ShieldCheck }

export default function Sustainability() {
  return (
    <section id="sustainability" className="scroll-mt-32 py-16 sm:py-20">
      <SectionHeader kicker="Sustainable Development" title="Sustainability & Social Impact"
        sub="How my research, educational work and technical projects align with the United Nations Sustainable Development Goals." />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {initiatives.map(({ goal, summary, evidence }) => {
          const { title, color } = goals[goal]
          const Icon = icons[goal]
          return (
            <motion.article key={goal} id={`sdg-${goal}`} variants={fadeUp}
              className="flex scroll-mt-32 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="h-1.5" style={{ backgroundColor: color }} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl text-white" style={{ backgroundColor: color }}>
                    <Icon size={28} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">SDG {goal}</p>
                    <h3 className="mt-1 text-lg font-semibold leading-snug">{title}</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{summary}</p>
                <div className="mt-auto pt-5">
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">Supporting work</h4>
                  <ul className="space-y-2">
                    {evidence.map(({ title, href, type }) => (
                      <li key={href}>
                        <a href={href} target={href.startsWith('#') ? undefined : '_blank'} rel={href.startsWith('#') ? undefined : 'noopener noreferrer'}
                          className="group flex items-start gap-3 rounded-lg border border-white/10 bg-slate-900/50 p-3 hover:border-cyan-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs text-slate-400">{type}</span>
                            <span className="mt-1 block text-sm font-medium text-slate-100 group-hover:text-cyan-300">{title}</span>
                          </span>
                          <ArrowUpRight size={16} className="mt-1 shrink-0 text-slate-400" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>
      <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-6">
        <h3 className="text-lg font-semibold">My vision</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">To develop accessible, ethical AI solutions, share knowledge with learners and explore collaborations that advance education, responsible innovation and digital safety.</p>
        <p className="mt-4 text-xs leading-relaxed text-slate-400">These alignments describe the focus and potential of my work, not measured SDG outcomes or UN endorsement. <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline">Learn about the UN goals.</a></p>
      </div>
    </section>
  )
}
