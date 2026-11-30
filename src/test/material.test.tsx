import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import App from '../App'
import { AppProvider } from '../state'
import { questions } from '../lib/bank'
import { documents, glossary, lessons, PLATFORM_NAME, units } from '../data/material'
import { lessonQuestions } from '../views/Lesson'

const mount = () => render(<AppProvider><App /></AppProvider>)
const go = async (hash: string) =>
  act(async () => {
    window.location.hash = hash
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })

describe('بيانات المادة العلمية', () => {
  it('دروس بمعرفات فريدة، ولكل درس محتوى ومصدر، وكل وحدة فيها دروس', () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
    for (const l of lessons) {
      expect(l.blocks.length, l.id).toBeGreaterThan(2)
      expect(l.source, l.id).toBeTruthy()
    }
    for (const u of units) expect(lessons.some((l) => l.unit === u.n), `unit ${u.n}`).toBe(true)
  })

  it('المسرد يضم مصطلحات التكليف الـ151 دون تكرار', () => {
    expect(glossary).toHaveLength(151)
    expect(new Set(glossary.map((g) => g.ar)).size).toBe(151)
    for (const g of glossary) expect(g.en && g.def, g.ar).toBeTruthy()
  })

  it('كل سؤال في البنك مرتبط بدرس، ولا توجد موضوعات وهمية في الدروس', () => {
    const mapped = new Set(lessons.flatMap((l) => l.topics ?? []))
    const all = new Set(questions.map((q) => q.theory))
    for (const t of all) expect(mapped.has(t), t).toBe(true)
    for (const t of mapped) expect(all.has(t), t).toBe(true)
    expect(lessons.reduce((n, l) => n + lessonQuestions(l.id).length, 0)).toBeGreaterThanOrEqual(100)
  })

  it('ملفا PDF موجودان في public/materials', () => {
    for (const d of documents) {
      const f = resolve(__dirname, '../../public', d.href.replace(/^.*materials\//, 'materials/'))
      expect(existsSync(f), f).toBe(true)
      expect(readFileSync(f).subarray(0, 4).toString()).toBe('%PDF')
    }
  })
})

describe('واجهة المادة العلمية والأسئلة والإجابات', () => {
  it('الاسم الجديد للمنصة في العنوان والترويسة والصفحة الرئيسية', async () => {
    expect(readFileSync(resolve(__dirname, '../../index.html'), 'utf8')).toContain(`<title>${PLATFORM_NAME}</title>`)
    await go('/')
    mount()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(PLATFORM_NAME)
    expect(screen.getAllByText(PLATFORM_NAME).length).toBeGreaterThanOrEqual(2)
    const nav = screen.getByRole('navigation', { name: 'القائمة الرئيسية' })
    expect(within(nav).getByRole('link', { name: /المادة العلمية/ })).toHaveAttribute('href', '#/material')
    expect(within(nav).getByRole('link', { name: /الأسئلة والإجابات/ })).toHaveAttribute('href', '#/qa')
    expect(screen.getByRole('button', { name: /ابدأ الامتحان/ })).toBeInTheDocument()
  })

  it('صفحة المادة العلمية: الملفان للفتح والتحميل وكل الدروس', async () => {
    await go('/material')
    mount()
    expect(screen.getByRole('heading', { level: 1, name: 'المادة العلمية' })).toBeInTheDocument()
    const docs = screen.getAllByTestId('document')
    expect(docs).toHaveLength(2)
    for (const d of docs) {
      expect(within(d).getByRole('link', { name: /فتح الملف/ }).getAttribute('href')).toMatch(/materials\/.+\.pdf$/)
      expect(within(d).getByRole('link', { name: /تحميل/ })).toHaveAttribute('download')
    }
    for (const l of lessons) expect(document.querySelector(`a[href="#/lesson?id=${l.id}"]`), l.id).not.toBeNull()
  })

  it('صفحة الدرس: المحتوى والتنقل ورابط أسئلة الدرس', async () => {
    const user = userEvent.setup()
    await go('/lesson?id=reactance')
    mount()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('نظرية المقاومة النفسية')
    expect(screen.getByTestId('lesson-body')).toHaveTextContent('الأثر المرتد')
    expect(screen.getByRole('link', { name: /الدرس التالي/ })).toHaveAttribute('href', '#/lesson?id=public-sphere')
    await user.click(screen.getByRole('link', { name: /أسئلة هذا الدرس/ }))
    await act(async () => window.dispatchEvent(new HashChangeEvent('hashchange')))
    const items = screen.getAllByTestId('qa-item')
    expect(items).toHaveLength(lessonQuestions('reactance').length)
  })

  it('درس غير موجود يعرض رسالة ورابط عودة', async () => {
    await go('/lesson?id=nope')
    mount()
    expect(screen.getByText('لم يتم العثور على هذا الدرس.')).toBeInTheDocument()
  })

  it('مسرد المصطلحات يبحث بالعربية والإنجليزية', async () => {
    const user = userEvent.setup()
    await go('/glossary')
    mount()
    expect(screen.getAllByTestId('glossary-item')).toHaveLength(151)
    await user.type(screen.getByRole('searchbox'), 'Framing')
    const hits = screen.getAllByTestId('glossary-item')
    expect(hits.some((h) => h.textContent!.includes('التأطير'))).toBe(true)
    expect(hits.length).toBeLessThan(10)
  })

  it('الأسئلة والإجابات: الـ100 بإجاباتها، وتصفية المحاور، وإخفاء الإجابات', async () => {
    const user = userEvent.setup()
    await go('/qa')
    mount()
    let items = screen.getAllByTestId('qa-item')
    expect(items).toHaveLength(100)
    // every card shows the correct answer text
    for (const it of items) expect(it).toHaveTextContent(`الإجابة: `)
    expect(items[0]).toHaveTextContent(questions[0].options[questions[0].correctIndex])

    await user.click(screen.getByRole('button', { name: /^المقارنات بين النظريات/ }))
    items = screen.getAllByTestId('qa-item')
    expect(items).toHaveLength(questions.filter((q) => q.section === 'المقارنات بين النظريات').length)

    await user.click(screen.getByRole('switch'))
    items = screen.getAllByTestId('qa-item')
    expect(items[0]).not.toHaveTextContent('الإجابة: ')
    await user.click(within(items[0]).getByRole('button', { name: 'إظهار الإجابة' }))
    expect(screen.getAllByTestId('qa-item')[0]).toHaveTextContent('الإجابة: ')
  })
})
