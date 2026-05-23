# The `node:worker_threads` module

<span></span>

Available since Node.js 10 (stable in 12).  
The API for **CPU-bound parallelism in JavaScript**.

```js
// main.js
const { Worker, isMainThread, workerData } = require('worker_threads')
if (isMainThread) {
  const worker = new Worker(__filename, {
    workerData: { input: 42 }
  })
  worker.on('message', result => console.log('result:', result))
  worker.on('error', err => console.error(err))
  worker.on('exit', code => console.log('exited with', code))
} else {
  // This runs in the worker thread
  const { parentPort, workerData } = require('worker_threads')
  const result = workerData.input ** 2
  parentPort.postMessage(result)
}
```

<v-click>

Each worker gets its own: **V8 isolate · libuv instance · event loop · heap**

This is crucial to offload CPU-intensive tasks out of the main thread.

</v-click>

<!-- SPEAKER: 

  "its own heap" is why postMessage must clone or transfer — not just an API decision 

-->
