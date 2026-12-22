import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, symlinkSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { it } from 'node:test'

// Vercel compiles each api/*.ts file to JavaScript and runs it with plain Node.
// The other tests run the TypeScript directly, so they cannot catch an import that
// only breaks after compilation (which crashed every endpoint in production once).
it('every api function loads after being compiled to JavaScript', () => {
  const out = mkdtempSync(path.join(tmpdir(), 'betaweb-build-'))
  try {
    execFileSync('npx', [
      'tsc', 'api/checkout.ts', 'api/webhook.ts', 'api/portal.ts',
      '--outDir', out, '--rootDir', '.', '--module', 'nodenext', '--moduleResolution', 'nodenext',
      '--target', 'es2022', '--skipLibCheck', '--types', 'node',
    ], { stdio: 'pipe' })
    copyFileSync('package.json', path.join(out, 'package.json'))
    symlinkSync(path.resolve('node_modules'), path.join(out, 'node_modules'))
    for (const name of ['checkout', 'webhook', 'portal']) {
      execFileSync('node', ['-e', `import(${JSON.stringify(path.join(out, 'api', `${name}.js`))})`], { stdio: 'pipe' })
    }
  } finally {
    rmSync(out, { recursive: true, force: true })
  }
})
