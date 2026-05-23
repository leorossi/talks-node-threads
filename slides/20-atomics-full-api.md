# Atomics — the full API

```js
Atomics.load(view, index)               // atomic read
Atomics.store(view, index, value)       // atomic write
Atomics.add(view, index, delta)         // fetch-and-add
Atomics.sub(view, index, delta)         // fetch-and-subtract
Atomics.and / .or / .xor               // bitwise ops
Atomics.compareExchange(view, i, expected, replacement) // CAS
Atomics.exchange(view, index, value)    // swap

// Blocking coordination
Atomics.wait(view, index, value)        // block until view[index] !== value
Atomics.notify(view, index, count)      // wake up waiting threads
Atomics.waitAsync(view, index, value)   // non-blocking, returns Promise
```
<div style="text-align: center; margin-top: 0.5rem;">
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics" target="_blank">
        https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics
    </a>
</div>

<v-click>

From these primitives you can build:
- **Mutex** — mutual exclusion lock
- **Semaphore** — counted resource guard
- **Ring buffer** — lock-free producer/consumer queue

</v-click>
<!-- SPEAKER: Atomics.waitAsync is the one that plays nicely with the event loop — Atomics.wait blocks the thread entirely -->
