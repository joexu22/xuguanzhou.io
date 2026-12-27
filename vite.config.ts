import react from '@vitejs/plugin-react'
import { marked } from 'marked'
import { defineConfig, type Plugin } from 'vite'

// Turns content/**/*.md into { meta, html } at build time, so no Markdown
// parser ships to the browser. Front matter is "Key: value" per line, split on
// the first colon (values may contain colons, so this is not YAML).
function markdown(): Plugin {
  return {
    name: 'markdown-content',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md')) return
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, '\n'))
      if (!match) throw new Error(`${id}: missing front matter`)
      const meta: Record<string, string> = {}
      for (const line of match[1].split('\n')) {
        const colon = line.indexOf(':')
        if (colon > 0) meta[line.slice(0, colon).trim().toLowerCase()] = line.slice(colon + 1).trim()
      }
      const html = marked.parse(match[2], { async: false })
      return { code: `export default ${JSON.stringify({ meta, html })}`, map: null, moduleType: 'js' }
    },
  }
}

export default defineConfig({
  plugins: [markdown(), react()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
})
