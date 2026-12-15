import { execFileSync } from 'node:child_process'

export interface Browser {
  run(...args: string[]): string
  close(): void
}

export function openBrowser(prefix: string): Browser {
  const session = execFileSync('agent-browser', ['session', 'id', '--scope', 'worktree', '--prefix', prefix], {
    encoding: 'utf8',
  }).trim()
  const run = (...args: string[]): string => execFileSync('agent-browser', ['--session', session, ...args], { encoding: 'utf8' })
  return { run, close: () => void run('close') }
}

export async function requireServer(url: string, hint: string): Promise<void> {
  const running = await fetch(url).then(({ ok }) => ok, () => false)
  if (running) return
  console.error(hint)
  process.exit(1)
}
