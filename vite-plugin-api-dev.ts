import fs from 'node:fs'
import type { IncomingMessage } from 'node:http'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * Serves Vercel-style functions from /api during `vite dev`, so Stripe checkout
 * works locally. On Vercel, /api/*.ts is deployed natively and this plugin is
 * not involved (it only hooks the dev server).
 */
export default function apiDev(): Plugin {
  return {
    name: 'betaweb-api-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/api\/([a-z0-9-]+)(?:\?.*)?$/i)
        if (!match) return next()
        const filePath = path.resolve(server.config.root, 'api', `${match[1]}.ts`)
        if (!fs.existsSync(filePath)) {
          res.statusCode = 404
          res.end()
          return
        }
        try {
          const mod = await server.ssrLoadModule(`/api/${match[1]}.ts`)
          const handler = mod[req.method ?? 'GET']
          if (typeof handler !== 'function') {
            res.statusCode = 405
            res.end()
            return
          }
          const response: Response = await handler(await toRequest(req))
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (error) {
          server.config.logger.error(`[api-dev] ${String(error)}`)
          res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

async function toRequest(req: IncomingMessage): Promise<Request> {
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(chunk as Buffer)
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === 'string') headers.set(key, value)
    else if (Array.isArray(value)) headers.set(key, value.join(', '))
  }
  const url = `http://${req.headers.host ?? 'localhost'}${req.url}`
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD'
  return new Request(url, { method: req.method, headers, body: hasBody ? Buffer.concat(chunks) : undefined })
}
