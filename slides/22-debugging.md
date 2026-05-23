# Debugging & observability

```js
// Heap per thread
const v8 = require('v8')
v8.getHeapStatistics()          // total, used, limit

// Memory breakdown
process.memoryUsage()
// { rss, heapTotal, heapUsed, external, arrayBuffers }

// Thread ID (inside a worker)
const { threadId } = require('worker_threads')
console.log(threadId)           // 0 = main, 1+ = workers

// Detecting event loop lag
const { monitorEventLoopDelay } = require('perf_hooks')
const h = monitorEventLoopDelay({ resolution: 10 })
h.enable()
setTimeout(() => {
  console.log('p99 lag:', h.percentile(99), 'ms')
}, 5000)
```

**Tooling:**  [Clinic.js](https://clinicjs.org/) · [0x](https://github.com/davidmarkclements/0x) · [N|Solid](https://nodesource.com/products/nsolid)

<!-- SPEAKER: monitorEventLoopDelay is your canary — if p99 spikes, you have blocking work on the main thread -->
