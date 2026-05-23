# `SharedArrayBuffer` + `Atomics`

<span></span>

The only way to share actual memory across threads.  
Lives **outside** all V8 heaps: raw OS-allocated memory.

```js
// main.js
const sab = new SharedArrayBuffer(4)          // 4 bytes, shared
const view = new Int32Array(sab)
worker.postMessage(view)                       // no transfer needed
// Both threads now read/write the SAME 4 bytes
```

**The race condition problem**

```js
// Thread A                      // Thread B — running concurrently
view[0] = view[0] + 1            view[0] = view[0] + 1
// read(0) → modify → write      // read(0) → modify → write
// Result: 1, not 2 ← data race!
```

**The Atomics solution**

```js
Atomics.add(view, 0, 1)   // read-modify-write as ONE atomic operation
                           // no other thread can interleave
```

<!-- SPEAKER: Atomics.wait() / Atomics.notify() let you build mutexes and semaphores in pure JS -->
