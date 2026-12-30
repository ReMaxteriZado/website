import nonTouchableWordsRaw from '@/components/web/home/header/NonTouchableWords.vue?raw'
import scrollDownRaw from '@/components/web/home/ScrollDown.vue?raw'
import followCursorRaw from '@/components/web/partials/FollowCursor.vue?raw'

function dedent(code) {
  const lines = code.replace(/^\n+|\n+$/g, '').split('\n')
  const nonEmpty = lines.filter((line) => line.trim().length > 0)
  if (nonEmpty.length === 0) return ''

  const minIndent = Math.min(...nonEmpty.map((line) => line.match(/^ */)[0].length))
  return lines.map((line) => line.slice(minIndent)).join('\n')
}

function extractSfcBlock(source, tag) {
  const normalized = source.replace(/\r\n/g, '\n')
  const regex = new RegExp(`^<${tag}(?:\\s[^>]*)?>\\n([\\s\\S]*?)\\n<\\/${tag}>\\s*$`, 'gm')
  const matches = [...normalized.matchAll(regex)]

  return matches.map((match) => dedent(match[1])).join('\n\n')
}

function buildCodes(source, blocks) {
  return blocks
    .map(({ block, language, columnWidth }) => ({
      language,
      code: extractSfcBlock(source, block),
      ...(columnWidth ? { columnWidth } : {}),
    }))
    .filter(({ code }) => code.length > 0)
}

const components = [
  {
    name: 'NonTouchableWords.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.nonTouchableWords',
    goToComponent: '.non-touchable-header',
    codes: buildCodes(nonTouchableWordsRaw, [
      { block: 'template', language: 'html' },
      { block: 'style', language: 'scss' },
      { block: 'script', language: 'javascript', columnWidth: 'col-12' },
    ]),
  },
  {
    name: 'ScrollDown.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.scrollDown',
    goToComponent: '.scroll-down',
    codes: buildCodes(scrollDownRaw, [
      { block: 'template', language: 'html' },
      { block: 'style', language: 'scss' },
      { block: 'script', language: 'javascript', columnWidth: 'col-12' },
    ]),
  },
  {
    name: 'FollowCursor.vue',
    badge: 'Vue 3',
    descriptionKey: 'github.descriptions.followCursor',
    codes: buildCodes(followCursorRaw, [
      { block: 'script', language: 'javascript' },
      { block: 'style', language: 'scss' },
    ]),
  },
]

export default components
