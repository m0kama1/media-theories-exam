import { documents, glossary, lessonNumber, lessons, lessonsOfUnit, units } from '../data/material'
import { Icon } from '../components/Icon'
import { PageTitle } from '../components/ui'

export function Material() {
  return (
    <div className="space-y-10 animate-fade-in">
      <PageTitle
        title="المادة العلمية"
        subtitle={`${lessons.length} درسًا منظمًا في ${units.length} وحدات، مأخوذة من كتاب المادة وتكليف المصطلحات، مع الملفين الأصليين للقراءة والتحميل.`}
        actions={
          <a href="#/glossary" className="btn-ghost">
            <Icon name="search" className="h-4 w-4" /> مسرد المصطلحات ({glossary.length})
          </a>
        }
      />

      <section aria-labelledby="docs-h">
        <h2 id="docs-h" className="mb-3 text-lg font-bold">الملفات الأصلية</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {documents.map((d) => (
            <article key={d.id} className="card flex flex-col p-5" data-testid="document">
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-12 shrink-0 place-items-center rounded-lg bg-rose-50 text-xs font-bold text-rose-600 ring-1 ring-rose-100 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20">PDF</div>
                <div className="min-w-0">
                  <h3 className="font-bold leading-snug">{d.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d.kind}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{d.by} · {d.pages} صفحة · {d.size}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2 pt-1 sm:mt-auto">
                <a href={d.href} target="_blank" rel="noopener" className="btn-primary flex-1">
                  <Icon name="external" className="h-4 w-4" /> فتح الملف
                </a>
                <a href={d.href} download={d.file} className="btn-ghost flex-1">
                  <Icon name="download" className="h-4 w-4" /> تحميل
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {units.map((u) => (
        <section key={u.n} aria-labelledby={`unit-${u.n}`}>
          <div className="mb-3">
            <h2 id={`unit-${u.n}`} className="text-lg font-bold">
              <span className="text-brand-600 dark:text-brand-300">الوحدة {u.n}:</span> {u.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{u.desc}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lessonsOfUnit(u.n).map((l) => (
              <a
                key={l.id}
                href={`#/lesson?id=${l.id}`}
                className="card group flex gap-3 p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md dark:hover:border-brand-500/50"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-sm font-bold tabular-nums text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
                  {lessonNumber(l.id)}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug group-hover:text-brand-700 dark:group-hover:text-brand-300">{l.title}</span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">{l.lead}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
