import { Fragment, type ReactNode } from 'react'
import type { Block, Term, TheoryCard } from '../data/material'
import { Icon } from './Icon'

/** نص بسيط يدعم **غامق** */
export function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i} className="font-bold text-slate-900 dark:text-white">{p.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

function TheoryBox({ c }: { c: TheoryCard }) {
  return (
    <article className="card overflow-hidden" data-testid="theory-card">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-100 bg-slate-50/70 px-5 py-3 dark:border-slate-800 dark:bg-slate-800/40">
        <h3 className="text-lg font-bold">{c.name}</h3>
        <span dir="ltr" className="text-sm text-slate-500 dark:text-slate-400">{c.en}</span>
      </header>
      <div className="space-y-3 p-5">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="chip bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">الرواد: <span dir="ltr">{c.pioneers}</span></span>
          <span className="chip bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">نوع التأثير: {c.effect}</span>
        </div>
        <p className="leading-loose"><Rich text={c.idea} /></p>
        {c.more && <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400"><Rich text={c.more} /></p>}
      </div>
    </article>
  )
}

export function TermList({ items }: { items: Term[] }) {
  return (
    <dl className="divide-y divide-slate-100 dark:divide-slate-800">
      {items.map((t) => (
        <div key={t.ar} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-4">
          <dt>
            <div className="font-bold text-brand-700 dark:text-brand-300">{t.ar}</div>
            <div dir="ltr" className="text-right text-xs text-slate-500 dark:text-slate-400">{t.en}</div>
          </dt>
          <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{t.def}</dd>
        </div>
      ))}
    </dl>
  )
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'h':
      return <h2 className="pt-2 text-xl font-bold">{b.text}</h2>
    case 'p':
      return <p className="leading-loose text-slate-700 dark:text-slate-300"><Rich text={b.text} /></p>
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`space-y-1.5 ps-6 leading-relaxed text-slate-700 dark:text-slate-300 ${b.ordered ? 'list-decimal' : 'list-disc'} marker:text-brand-500`}>
          {b.items.map((it, i) => <li key={i}><Rich text={it} /></li>)}
        </Tag>
      )
    }
    case 'table':
      return (
        <figure className="space-y-2">
          {b.caption && <figcaption className="text-sm font-semibold text-slate-600 dark:text-slate-400">{b.caption}</figcaption>}
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 text-start dark:bg-slate-800/60">
                  {b.head.map((h) => <th key={h} className="border-b border-slate-200 px-4 py-2.5 text-start font-bold dark:border-slate-700">{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {b.rows.map((r, i) => (
                  <tr key={i} className="align-top odd:bg-white even:bg-slate-50/40 dark:odd:bg-transparent dark:even:bg-slate-800/20">
                    {r.map((c, j) => <td key={j} className={`px-4 py-2.5 leading-relaxed ${j === 0 ? 'font-semibold' : 'text-slate-700 dark:text-slate-300'}`}><Rich text={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )
    case 'example':
      return (
        <aside className="rounded-2xl border border-sky-200 bg-sky-50 p-5 dark:border-sky-500/30 dark:bg-sky-500/10">
          <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-sky-800 dark:text-sky-200">
            <Icon name="bulb" className="h-4 w-4" /> {b.title ?? 'مثال افتراضي'}
          </div>
          <p className="leading-loose text-sky-950 dark:text-sky-100"><Rich text={b.text} /></p>
        </aside>
      )
    case 'note':
      return (
        <aside className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-900">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
          <p className="text-slate-700 dark:text-slate-300"><Rich text={b.text} /></p>
        </aside>
      )
    case 'flow':
      return (
        <figure className="space-y-2">
          {b.caption && <figcaption className="text-sm font-semibold text-slate-600 dark:text-slate-400">{b.caption}</figcaption>}
          <ol className="flex flex-wrap items-stretch gap-2">
            {b.steps.map((s, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-800 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-100">
                  <span className="me-1.5 text-xs text-brand-500 tabular-nums">{i + 1}</span>{s}
                </span>
                {i < b.steps.length - 1 && <Icon name="next" className="h-4 w-4 shrink-0 text-slate-400" />}
              </li>
            ))}
          </ol>
        </figure>
      )
    case 'theory':
      return <TheoryBox c={b.card} />
    case 'terms':
      return (
        <section className="card overflow-hidden">
          <header className="flex items-center gap-2 border-b border-slate-100 px-5 py-3 font-bold dark:border-slate-800">
            <Icon name="list" className="h-4 w-4 text-brand-500" /> {b.title ?? 'مصطلحات الدرس'}
            <span className="chip ms-auto bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{b.items.length}</span>
          </header>
          <TermList items={b.items} />
        </section>
      )
    case 'summary':
      return (
        <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
          <div className="mb-2 font-bold text-amber-900 dark:text-amber-200">{b.title ?? 'للمذاكرة'}</div>
          <ul className="space-y-1.5 text-amber-950 dark:text-amber-100">
            {b.items.map((it, i) => (
              <li key={i} className="flex gap-2 leading-relaxed"><span className="text-amber-500">◂</span><span><Rich text={it} /></span></li>
            ))}
          </ul>
        </aside>
      )
  }
}
