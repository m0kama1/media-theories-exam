import type { Lesson, Term, Unit } from './types'
import { unit1and2 } from './unit1-2'
import { unit3 } from './unit3'
import { unit4a } from './unit4a'
import { unit4b } from './unit4b'
import { unit5 } from './unit5'

export type { Block, Lesson, Term, TheoryCard, Unit } from './types'

export const PLATFORM_NAME = 'منصة التدريب والتقييم الذاتي لنظريات التأثير الإعلامي'

export const units: Unit[] = [
  { n: 1, title: 'مدخل تأسيسي', desc: 'مفهوم التأثير الإعلامي ومستوياته وتطور تصورات قوته' },
  { n: 2, title: 'النظريات العشرون', desc: 'نظريات المضمون والجمهور والإقناع والمجتمع والوسيلة، مع جدول مقارن' },
  { n: 3, title: 'الإعلام وتأثيراته', desc: 'الوظائف، والإعلام الحديث، والبينية، والمنطلقات الكمية والكيفية' },
  { n: 4, title: 'النظريات والمداخل الإحدى عشرة', desc: 'شرح تفصيلي لكل نظرية: تعريف ونشأة ومفاهيم وفروض وآلية ومثال وحدود' },
  { n: 5, title: 'مصطلحات البيئة الرقمية والبلاغة', desc: 'ظواهر رقمية حديثة ومصطلحات تحليل الخطاب من تكليف المصطلحات' },
]

export const lessons: Lesson[] = [...unit1and2, ...unit3, ...unit4a, ...unit4b, ...unit5]
export const lessonById = new Map(lessons.map((l) => [l.id, l]))
export const lessonsOfUnit = (n: number) => lessons.filter((l) => l.unit === n)

/** رقم الدرس التسلسلي (يبدأ من 1) */
export const lessonNumber = (id: string) => lessons.findIndex((l) => l.id === id) + 1

/** كل المصطلحات من كل الدروس، مع الدرس الذي وردت فيه */
export interface GlossaryEntry extends Term {
  lessonId: string
  lessonTitle: string
}
export const glossary: GlossaryEntry[] = lessons.flatMap((l) =>
  l.blocks.flatMap((b) => (b.t === 'terms' ? b.items.map((term) => ({ ...term, lessonId: l.id, lessonTitle: l.title })) : [])),
)

const BASE = import.meta.env.BASE_URL
export const documents = [
  {
    id: 'book',
    title: 'نظريات التأثير الإعلامي: الأسس والمفاهيم والتطبيقات',
    kind: 'كتاب دراسي للمذاكرة والمراجعة',
    by: 'إعداد الباحث محمد كمال عبدالله · إشراف أ.د. محمد زين',
    pages: 43,
    size: '1.0 ميجابايت',
    href: `${BASE}materials/media-effects-theories-book.pdf`,
    file: 'نظريات_التأثير_الإعلامي_كتاب_دراسي.pdf',
  },
  {
    id: 'terms',
    title: 'تكليف: مصطلحات نظريات التأثير الإعلامي',
    kind: '151 مصطلحًا بمقابلها الإنجليزي وتعريفها',
    by: 'إعداد دفعة تمهيدي ماجستير الصحافة الإخبارية · إشراف أ.د. محمد زين',
    pages: 12,
    size: '0.4 ميجابايت',
    href: `${BASE}materials/media-theories-terms.pdf`,
    file: 'تكليف_مصطلحات_نظريات_التأثير_الإعلامي.pdf',
  },
]

/** تطبيع عربي بسيط للبحث: إزالة التشكيل وتوحيد الألف والياء والتاء المربوطة */
export function normalizeAr(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
