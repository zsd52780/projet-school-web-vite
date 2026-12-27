import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const result = await build({
  root,
  configFile: resolve(root, 'vite.config.js'),
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    write: false,
    copyPublicDir: false,
    cssCodeSplit: false,
    sourcemap: false,
    lib: {
      entry: resolve(root, 'src/main.js'),
      name: 'TechSpacePreview',
      formats: ['iife'],
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})

const output = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output)
const scripts = output.filter((item) => item.type === 'chunk')
const styles = output.filter((item) => item.type === 'asset' && item.fileName.endsWith('.css'))
if (scripts.length !== 1 || scripts[0].imports.length || scripts[0].dynamicImports.length) {
  throw new Error('本地预览必须只包含一个独立脚本，不能依赖外部模块。')
}
if (output.some((item) => item.type === 'asset' && !item.fileName.endsWith('.css'))) {
  throw new Error('本地预览发现未内联的资源，请先将资源纳入独立文件。')
}

const [template, favicon] = await Promise.all([
  readFile(resolve(root, 'index.html'), 'utf8'),
  readFile(resolve(root, 'public/favicon.svg')),
])
const scriptTag = '<script type="module" src="/src/main.js"></script>'
if (!template.includes(scriptTag)) throw new Error('未找到应用入口，请更新本地预览构建脚本。')
const css = styles.map((item) => String(item.source)).join('\n').replace(/<\/style/gi, '<\\/style')
const script = scripts[0].code.replace(/<\/script/gi, '<\\/script')
const html = template
  .replace('href="./favicon.svg"', () => `href="data:image/svg+xml;base64,${favicon.toString('base64')}"`)
  .replace('</head>', () => `  <style>${css}</style>\n  </head>`)
  .replace(scriptTag, () => `<script>${script}</script>`)
const destination = resolve(root, '本地预览.html')
await writeFile(destination, html, 'utf8')
console.log(`已生成 ${destination}（${Math.ceil(Buffer.byteLength(html) / 1024)} KB），双击即可预览。`)
