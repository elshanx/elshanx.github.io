import { execFileSync } from 'node:child_process'
import { requireServer } from './ab.ts'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const page = `${process.argv[2] ?? 'http://localhost:4321'}/cv/`
await requireServer(page, 'Run pnpm build and pnpm preview first')

execFileSync(chrome, ['--headless=new', '--no-pdf-header-footer', '--virtual-time-budget=10000', '--print-to-pdf=public/cv.pdf', page], {
  stdio: 'ignore',
})
console.log('public/cv.pdf')
