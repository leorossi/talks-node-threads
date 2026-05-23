---
layout: two-cols
---

# Worker → Worker

<span></span>

The most powerful pattern — main thread creates the channel, then steps aside.

```js
// main.js
const { 
  Worker, 
  MessageChannel 
} = require('worker_threads')
const { port1, port2 } = new MessageChannel()

// Producer gets port1, Consumer gets port2
new Worker('./producer.js', {
  workerData: { port: port1 },
  transferList: [port1]
})
new Worker('./consumer.js', {
  workerData: { port: port2 },
  transferList: [port2]
})
// main thread is now out of the conversation
```

::right::

<v-click>

<div style="padding: 6.5rem 1.5rem; display: flex; flex-direction: column; gap: 1rem;">

```js
// producer.js
const { workerData } = require('worker_threads')
const port = workerData.port

port.postMessage({ n: 1 })
port.postMessage({ n: 2 })
port.postMessage({ done: true })
```

```js
// consumer.js
const { workerData } = require('worker_threads')
const port = workerData.port

port.on('message', ({ n, done }) => {
  if (done) return
  console.log('got', n)
})
```

</div>

</v-click>
<!-- SPEAKER: great for pipeline architectures — parse → transform → write -->
