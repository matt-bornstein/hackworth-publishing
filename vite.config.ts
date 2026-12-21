import { Readable } from 'node:stream'
import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite'
import { narration } from './server/narration.ts'

// Local development and preview use the same Web Request handler as the
// hosted function. No secret is defined in the client build.
function serveNarration(server: ViteDevServer | PreviewServer) {
  const { ELEVENLABS_API_KEY } = loadEnv(server.config.mode, server.config.root, 'ELEVENLABS_API_KEY')
  server.middlewares.use('/api/narration', async (req, res) => {
    const headers = new Headers()
    for (const [name, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers.set(name, value)
    }
    const abort = new AbortController()
    res.on('close', () => { if (!res.writableEnded) abort.abort() })
    const init = {
      method: req.method,
      headers,
      body: req.method === 'POST' ? Readable.toWeb(req) as ReadableStream<Uint8Array> : undefined,
      duplex: 'half',
      signal: abort.signal,
    } as const
    const request = new Request('http://localhost/api/narration', init)
    const result = await narration(request, ELEVENLABS_API_KEY)
    res.writeHead(result.status, Object.fromEntries(result.headers))
    res.end(Buffer.from(await result.arrayBuffer()))
  })
}

export default defineConfig({
  server: {
    // Keep local recordings private alongside Vite's defaults.
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/.pglite/**',
      ],
    },
    watch: { ignored: ['**/.pglite/**'] },
  },
  plugins: [{
    name: 'narration',
    configureServer: serveNarration,
    configurePreviewServer: serveNarration,
  }],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          // The binding only needs the scene graph. Cache the novel and
          // core independently, and keep WebGL out of the opening screen.
          includeDependenciesRecursively: false,
          groups: [
            { name: 'novel', test: /story\/text\.json$/ },
            // Only the cue sheets and navigation data, never the stage shops.
            { name: 'scores', test: /volumes\/[^/]+\/story\.ts$/, includeDependenciesRecursively: true },
            { name: 'three-core', test: /three\/build\/three\.core\.js$/ },
            { name: 'webgl', test: /three\/build\/three\.module\.js$/ },
          ],
        },
      },
    },
  },
})
