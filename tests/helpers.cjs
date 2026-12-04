// Shared helpers for the browser smoke tests.
// Each test serves one fixture page plus the built dist/ from a local server,
// so it runs exactly what the site would load from jsDelivr.
const http = require('http')
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')

function serve(fixture) {
  const page = path.join(__dirname, 'fixtures', fixture)
  const server = http
    .createServer((req, res) => {
      const p = req.url.split('?')[0]
      const file = p === '/' ? page : path.join(ROOT, path.normalize(p))
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404)
        return res.end()
      }
      res.writeHead(200, { 'Content-Type': file.endsWith('.js') ? 'text/javascript' : 'text/html' })
      fs.createReadStream(file).pipe(res)
    })
    .listen(0)
  return { server, base: `http://127.0.0.1:${server.address().port}/` }
}

module.exports = { serve }
