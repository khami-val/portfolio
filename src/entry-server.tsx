import { renderToString } from 'react-dom/server'
import { Site } from './App'
import { LangProvider, type Lang } from './i18n'

export { headTags, llmsTxt, pageMeta, sitemap } from './seo'

/** Static HTML of the page in one language, for crawlers that do not run JavaScript. */
export function render(lang: Lang) {
  return renderToString(
    <LangProvider initial={lang}>
      <Site />
    </LangProvider>,
  )
}
