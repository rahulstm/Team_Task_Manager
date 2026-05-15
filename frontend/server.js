import express from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const port = Number(process.env.PORT) || 8080
const host = '0.0.0.0'
const apiTarget = (process.env.API_TARGET || '').replace(/\/$/, '')

if (!apiTarget) {
  console.error('Set API_TARGET to your backend URL (no trailing slash).')
  process.exit(1)
}

const app = express()

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.use(
  '/api',
  createProxyMiddleware({
    target: apiTarget,
    changeOrigin: true,
  }),
)

const dist = path.join(__dirname, 'dist')
app.use(express.static(dist))
app.use((_req, res) => {
  res.sendFile(path.join(dist, 'index.html'))
})

app.listen(port, host, () => {
  console.log(`App on http://${host}:${port}`)
})
