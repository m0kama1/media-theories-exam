import type { ReactNode } from 'react'
import { useApp } from '../state'
import { navigate } from '../lib/router'
import { Icon } from './Icon'
import { AUTHOR, FACULTY, Logo, SUPERVISOR } from './Brand'
import { PLATFORM_NAME } from '../data/material'

const NAV = [
  { to: '/', label: 'الرئيسية', icon: 'home', match: ['/', '/results'] },
  { to: '/material', label: 'المادة العلمية', icon: 'book', match: ['/material', '/lesson', '/glossary'] },
  { to: '/qa', label: 'الأسئلة والإجابات', icon: 'list', match: ['/qa'] },
]

export function Layout({ children, focus = false, path = '/' }: { children: ReactNode; focus?: boolean; path?: string }) {
  const { theme, toggleTheme } = useApp()
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg print:hidden dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <button onClick={() => !focus && navigate('/')} className="flex items-center gap-2.5 text-start" aria-label="الصفحة الرئيسية">
            <Logo className="h-10 w-10" />
            <span className="leading-tight">
              <span className="block max-w-[15rem] text-sm font-bold leading-snug sm:max-w-xs">{PLATFORM_NAME}</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">{FACULTY}</span>
            </span>
          </button>
          {!focus && (
            <nav aria-label="القائمة الرئيسية" className="ms-auto hidden items-center gap-1 md:flex">
              {NAV.map((n) => {
                const active = n.match.includes(path)
                return (
                  <a key={n.to} href={`#${n.to}`} aria-current={active ? 'page' : undefined} className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${active ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                    <Icon name={n.icon} className="h-4 w-4" /> {n.label}
                  </a>
                )
              })}
            </nav>
          )}
          <button
            onClick={toggleTheme}
            className={`btn-ghost h-10 w-10 shrink-0 !p-0 ${focus ? 'ms-auto' : 'ms-auto md:ms-2'}`}
            aria-label={theme === 'dark' ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </header>
      {!focus && (
        <nav aria-label="القائمة الرئيسية للجوال" className="sticky top-16 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur-lg print:hidden md:hidden dark:border-slate-800 dark:bg-slate-950/90">
          <div className="mx-auto grid max-w-6xl grid-cols-3">
            {NAV.map((n) => {
              const active = n.match.includes(path)
              return (
                <a key={n.to} href={`#${n.to}`} aria-current={active ? 'page' : undefined} className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-semibold ${active ? 'border-brand-600 text-brand-700 dark:text-brand-200' : 'border-transparent text-slate-600 dark:text-slate-400'}`}>
                  <Icon name={n.icon} className="h-4 w-4" /> {n.label}
                </a>
              )
            })}
          </div>
        </nav>
      )}
      <main className="mx-auto max-w-6xl px-4 py-6 pb-12">{children}</main>
      {!focus && (
        <footer className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500 print:hidden dark:border-slate-800 dark:text-slate-400">
          {FACULTY} · إشراف {SUPERVISOR.name} · إعداد الباحث {AUTHOR}
        </footer>
      )}
    </div>
  )
}
