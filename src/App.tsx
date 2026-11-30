import { useEffect } from 'react'
import { navigate, useRoute } from './lib/router'
import { Layout } from './components/Layout'
import { Home } from './views/Home'
import { Exam } from './views/Exam'
import { Results } from './views/Results'
import { Material } from './views/Material'
import { Lesson } from './views/Lesson'
import { Glossary } from './views/Glossary'
import { QA } from './views/QA'

const ROUTES = ['/', '/exam', '/results', '/material', '/lesson', '/glossary', '/qa']

export default function App() {
  const { path, params } = useRoute()
  const known = ROUTES.includes(path)
  useEffect(() => {
    // Old links (/review, /setup, /study, /weak) fall back gracefully.
    if (path === '/review' && params.get('id')) navigate(`/results?id=${params.get('id')}`)
    else if (!known) navigate('/')
  }, [path, params, known])

  let view
  if (path === '/exam') view = <Exam />
  else if (path === '/results') view = <Results id={params.get('id')} />
  else if (path === '/material') view = <Material />
  else if (path === '/lesson') view = <Lesson key={params.get('id')} id={params.get('id')} />
  else if (path === '/glossary') view = <Glossary />
  else if (path === '/qa') view = <QA key={params.get('lesson') ?? 'all'} lessonId={params.get('lesson')} />
  else view = <Home />
  return <Layout focus={path === '/exam'} path={path}>{view}</Layout>
}
