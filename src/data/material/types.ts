/** مصطلح بالعربية ومقابله الإنجليزي وتعريف مختصر */
export interface Term {
  ar: string
  en: string
  def: string
}

/** بطاقة نظرية مختصرة (للنظريات العشرين) */
export interface TheoryCard {
  name: string
  en: string
  pioneers: string
  effect: string
  idea: string
  more?: string
}

export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { t: 'example'; title?: string; text: string }
  | { t: 'note'; text: string }
  | { t: 'flow'; caption?: string; steps: string[] }
  | { t: 'theory'; card: TheoryCard }
  | { t: 'terms'; title?: string; items: Term[] }
  | { t: 'summary'; title?: string; items: string[] }

export interface Lesson {
  id: string
  unit: number
  title: string
  en?: string
  /** سطر يلخص فكرة الدرس */
  lead: string
  /** موضعه في الكتاب أو في ملف المصطلحات */
  source: string
  blocks: Block[]
  /** قيم الحقل theory في بنك الأسئلة المرتبطة بالدرس */
  topics?: string[]
}

export interface Unit {
  n: number
  title: string
  desc: string
}
