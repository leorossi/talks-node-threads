# Communicating between threads

<span></span>

Three strategies, different trade-offs:

<v-click>

**1. Structured clone (default postMessage)**
```js
worker.postMessage({ data: largeObject }) // deep copy — safe, O(n)
```

</v-click>

<v-click>

**2. Transfer (zero-copy, neutering)**
```js
const buf = new ArrayBuffer(1024 * 1024)
worker.postMessage(buf, [buf])   // O(1) — buf.byteLength === 0 now
```
</v-click>

<v-click>

**3. Shared memory**
```js
const sab = new SharedArrayBuffer(4)
worker.postMessage(new Int32Array(sab)) // same physical RAM — needs Atomics
```

</v-click>





<!-- SPEAKER

choosing wrong here is the #1 perf mistake with worker_threads

Not all objects can be sent via a MessagePort. 

A object cannot contain functions or some native Node.js object (as net.Socket).

-->
