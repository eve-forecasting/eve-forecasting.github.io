import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'custom',
  plugins: [
    react(),
    {
      name: 'eve-ssg-dev',
      configureServer(server) {
        return () => {
          server.middlewares.use(async (req, res, next) => {
            const url = req.url ?? '/'
            const pathname = url.split('?')[0] ?? '/'

            if (pathname === '/assets/site.css') {
              try {
                const mod = (await server.ssrLoadModule('/src/render.tsx')) as {
                  getSiteCss: () => string
                }
                res.statusCode = 200
                res.setHeader('Content-Type', 'text/css; charset=utf-8')
                res.end(mod.getSiteCss())
              } catch (error) {
                next(error)
              }
              return
            }

            if (
              pathname.startsWith('/@') ||
              pathname.startsWith('/node_modules') ||
              pathname === '/favicon.ico' ||
              /\.[a-zA-Z0-9]+$/.test(pathname)
            ) {
              next()
              return
            }

            try {
              const mod = (await server.ssrLoadModule('/src/render.tsx')) as {
                renderRequest: (url: string) => { status: number; html: string }
              }
              const result = mod.renderRequest(url)
              res.statusCode = result.status
              res.setHeader('Content-Type', 'text/html; charset=utf-8')
              res.end(result.html)
            } catch (error) {
              next(error)
            }
          })
        }
      },
    },
  ],
  build: {
    ssr: 'src/render.tsx',
    outDir: '.ssr',
    emptyOutDir: true,
    target: 'node22',
    rollupOptions: {
      output: {
        entryFileNames: 'render.js',
        format: 'es',
      },
    },
  },
})
