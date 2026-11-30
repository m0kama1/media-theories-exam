import { useMemo, useState } from 'react'
import { glossary, normalizeAr } from '../data/material'
import { Icon } from '../components/Icon'
import { PageTitle } from '../components/ui'

export function Glossary() {
  const [q, setQ] = useState('')
  const items = useMemo(() => {
    const n = normalizeAr(q)
    const list = n
      ? glossary.filter((t) => normalizeAr(`${t.ar} ${t.en} ${t.def}`).includes(n))
      : glossary
    return [...list].sort((a, b) => a.ar.localeCompare(b.ar, 'ar'))
  }, [q])

  return (
    <div className="mx-auto max-w-4xl animate-fade-in">
      <PageTitle
        title="مسرد المصطلحات"
        subtitle="كل مصطلحات الدروس مرتبة أبجديًا، بمقابلها الإنجليزي وتعريف مختصر ورابط للدرس الذي ورد فيه."
        actions={<a href="#/material" className="btn-ghost"><Icon name="prev" className="h-4 w-4" /> المادة العلمية</a>}
      />
      <label className="relative mb-4 block">
        <span className="sr-only">ابحث في المصطلحات</span>
        <Icon name="search" className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث بالعربية أو الإنجليزية: التأطير، Framing، الخوف من العزلة…"
          className="w-full rounded-xl border border-slate-200 bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-brand-500/30"
        />
      </label>
      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">{items.length} مصطلحًا</p>
      <div className="card divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((t) => (
          <div key={`${t.lessonId}-${t.ar}`} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-4" data-testid="glossary-item">
            <div>
              <div className="font-bold text-brand-700 dark:text-brand-300">{t.ar}</div>
              <div dir="ltr" className="text-right text-xs text-slate-500 dark:text-slate-400">{t.en}</div>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{t.def}</p>
              <a href={`#/lesson?id=${t.lessonId}`} className="mt-1 inline-block text-xs text-brand-600 hover:underline dark:text-brand-300">← {t.lessonTitle}</a>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="p-6 text-center text-sm text-slate-500">لا توجد نتائج. جرّب كلمة أخرى.</p>}
      </div>
    </div>
  )
}
