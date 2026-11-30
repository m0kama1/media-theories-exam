import { lessonById, lessonNumber, lessons, units } from '../data/material'
import { questions } from '../lib/bank'
import { BlockView } from '../components/LessonBlocks'
import { Icon } from '../components/Icon'

export function lessonQuestions(id: string) {
  const l = lessonById.get(id)
  const topics = new Set(l?.topics ?? [])
  return questions.filter((q) => topics.has(q.theory))
}

export function Lesson({ id }: { id: string | null }) {
  const lesson = id ? lessonById.get(id) : undefined
  if (!lesson) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <p className="mb-4 text-slate-600 dark:text-slate-400">لم يتم العثور على هذا الدرس.</p>
        <a href="#/material" className="btn-primary">العودة إلى المادة العلمية</a>
      </div>
    )
  }
  const n = lessonNumber(lesson.id)
  const prev = lessons[n - 2]
  const next = lessons[n]
  const unit = units.find((u) => u.n === lesson.unit)!
  const qs = lessonQuestions(lesson.id)

  return (
    <article className="mx-auto max-w-3xl animate-fade-in">
      <nav aria-label="مسار التصفح" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-slate-500 print:hidden dark:text-slate-400">
        <a href="#/material" className="hover:text-brand-600 hover:underline">المادة العلمية</a>
        <Icon name="next" className="h-3.5 w-3.5" />
        <span>الوحدة {unit.n}: {unit.title}</span>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-brand-600 text-white">الدرس {n} من {lessons.length}</span>
          <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Icon name="book" className="h-3.5 w-3.5" /> {lesson.source}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{lesson.title}</h1>
        {lesson.en && <p dir="ltr" className="text-right text-slate-500 dark:text-slate-400">{lesson.en}</p>}
        <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-400">{lesson.lead}</p>
      </header>

      <div className="space-y-6" data-testid="lesson-body">
        {lesson.blocks.map((b, i) => <BlockView key={i} b={b} />)}
      </div>

      <div className="mt-10 flex flex-wrap gap-2 print:hidden">
        {qs.length > 0 && (
          <a href={`#/qa?lesson=${lesson.id}`} className="btn-primary">
            <Icon name="target" className="h-4 w-4" /> أسئلة هذا الدرس وإجاباتها ({qs.length})
          </a>
        )}
        <button className="btn-ghost" onClick={() => window.print()}>
          <Icon name="printer" className="h-4 w-4" /> طباعة الدرس
        </button>
      </div>

      <nav aria-label="التنقل بين الدروس" className="mt-6 grid gap-3 border-t border-slate-200 pt-6 print:hidden sm:grid-cols-2 dark:border-slate-800">
        {prev ? (
          <a href={`#/lesson?id=${prev.id}`} className="card p-4 transition hover:border-brand-300">
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400"><Icon name="prev" className="h-3.5 w-3.5" /> الدرس السابق</span>
            <span className="mt-1 block font-semibold">{prev.title}</span>
          </a>
        ) : <span />}
        {next ? (
          <a href={`#/lesson?id=${next.id}`} className="card p-4 text-end transition hover:border-brand-300">
            <span className="flex items-center justify-end gap-1 text-xs text-slate-500 dark:text-slate-400">الدرس التالي <Icon name="next" className="h-3.5 w-3.5" /></span>
            <span className="mt-1 block font-semibold">{next.title}</span>
          </a>
        ) : (
          <a href="#/qa" className="card p-4 text-end transition hover:border-brand-300">
            <span className="text-xs text-slate-500 dark:text-slate-400">أنهيت الدروس</span>
            <span className="mt-1 block font-semibold">راجع الأسئلة والإجابات</span>
          </a>
        )}
      </nav>
    </article>
  )
}
