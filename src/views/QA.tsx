import { useMemo, useState } from 'react'
import { OPTION_LETTERS, questions, sections } from '../lib/bank'
import { lessonById, lessons, normalizeAr } from '../data/material'
import { lessonQuestions } from './Lesson'
import { Icon } from '../components/Icon'
import { DifficultyChip, PageTitle, Toggle } from '../components/ui'
import type { Question } from '../types'

const lessonOfTopic = new Map<string, { id: string; title: string }>()
for (const l of lessons) for (const t of l.topics ?? []) if (!lessonOfTopic.has(t)) lessonOfTopic.set(t, { id: l.id, title: l.title })

function QACard({ q, hide }: { q: Question; hide: boolean }) {
  const [shown, setShown] = useState(false)
  const reveal = !hide || shown
  const lesson = lessonOfTopic.get(q.theory)
  return (
    <article className="card p-5" data-testid="qa-item">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="chip bg-brand-600 font-bold tabular-nums text-white">س {q.id}</span>
        <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{q.theory}</span>
        <DifficultyChip d={q.difficulty} />
      </div>
      <h3 className="mb-4 font-semibold leading-relaxed">{q.question}</h3>
      <ol className="space-y-2">
        {q.options.map((o, i) => {
          const correct = reveal && i === q.correctIndex
          return (
            <li
              key={i}
              data-correct={i === q.correctIndex ? 'true' : undefined}
              className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed ${
                correct
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-100'
                  : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold ${correct ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                {correct ? <Icon name="check" className="h-3.5 w-3.5" /> : OPTION_LETTERS[i]}
              </span>
              <span className="flex-1">{o}</span>
            </li>
          )
        })}
      </ol>
      {reveal ? (
        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed dark:bg-slate-800/50">
          <p className="mb-1 font-bold text-emerald-700 dark:text-emerald-300">
            الإجابة: ({OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
          </p>
          <p className="text-slate-700 dark:text-slate-300">{q.explanation}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span><Icon name="book" className="inline h-3.5 w-3.5" /> {q.ref}</span>
            {lesson && <a href={`#/lesson?id=${lesson.id}`} className="text-brand-600 hover:underline dark:text-brand-300">← درس: {lesson.title}</a>}
          </p>
        </div>
      ) : (
        <button className="btn-ghost mt-4 w-full" onClick={() => setShown(true)}>
          <Icon name="eye" className="h-4 w-4" /> إظهار الإجابة
        </button>
      )}
    </article>
  )
}

export function QA({ lessonId }: { lessonId: string | null }) {
  const [section, setSection] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [hide, setHide] = useState(false)
  const lesson = lessonId ? lessonById.get(lessonId) : undefined

  const items = useMemo(() => {
    let list = lesson ? lessonQuestions(lesson.id) : questions
    if (!lesson && section !== 'all') list = list.filter((q) => q.section === section)
    const n = normalizeAr(query)
    if (n) list = list.filter((q) => normalizeAr([q.question, ...q.options, q.theory, q.explanation].join(' ')).includes(n))
    return list
  }, [lesson, section, query])

  const grouped = useMemo(() => {
    const m = new Map<string, Question[]>()
    for (const q of items) m.set(q.section, [...(m.get(q.section) ?? []), q])
    return [...m.entries()]
  }, [items])

  return (
    <div className="mx-auto max-w-4xl animate-fade-in">
      <PageTitle
        title="الأسئلة والإجابات"
        subtitle={`كل أسئلة الامتحان (${questions.length} سؤالًا) بإجاباتها الصحيحة وشرح مختصر وموضع كل إجابة في الكتاب، للمذاكرة المباشرة.`}
        actions={<button className="btn-ghost" onClick={() => window.print()}><Icon name="printer" className="h-4 w-4" /> طباعة</button>}
      />

      <div className="card mb-6 space-y-4 p-4 print:hidden">
        {lesson ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span>أسئلة درس: <b>{lesson.title}</b></span>
            <a href="#/qa" className="text-brand-600 hover:underline dark:text-brand-300">عرض كل الأسئلة</a>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2" role="group" aria-label="المحاور">
            {['all', ...sections].map((s) => {
              const c = s === 'all' ? questions.length : questions.filter((q) => q.section === s).length
              return (
                <button
                  key={s}
                  onClick={() => setSection(s)}
                  aria-pressed={section === s}
                  className={`chip cursor-pointer px-3 py-1.5 text-sm transition ${section === s ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                >
                  {s === 'all' ? 'كل المحاور' : s} <span className="opacity-70 tabular-nums">{c}</span>
                </button>
              )
            })}
          </div>
        )}
        <label className="relative block">
          <span className="sr-only">ابحث في الأسئلة</span>
          <Icon name="search" className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في نص السؤال أو الاختيارات أو اسم النظرية…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-brand-500/30"
          />
        </label>
        <Toggle id="hide-answers" checked={hide} onChange={setHide} label="إخفاء الإجابات لاختبار نفسي (إظهار كل إجابة بالضغط)" />
      </div>

      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">{items.length} سؤالًا</p>
      <div className="space-y-8">
        {grouped.map(([sec, qs]) => (
          <section key={sec}>
            <h2 className="mb-3 text-lg font-bold">{sec} <span className="text-sm font-normal text-slate-500">({qs.length})</span></h2>
            <div className="space-y-4">
              {qs.map((q) => <QACard key={`${q.id}-${hide}`} q={q} hide={hide} />)}
            </div>
          </section>
        ))}
        {items.length === 0 && <p className="card p-6 text-center text-sm text-slate-500">لا توجد أسئلة مطابقة.</p>}
      </div>
    </div>
  )
}
