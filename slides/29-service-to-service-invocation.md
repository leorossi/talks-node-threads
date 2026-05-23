# Service to service invocation
 
```js
import fastify from 'fastify'

export function create() {
  const app = fastify({})

  app.get('/fast', async () => {
    return { time: Date.now() }
  })

  app.get('/slow', async () => {
    const response = await fetch('http://worker.plt.local/hash')
    return response.json()
  })

  return app
}
```
