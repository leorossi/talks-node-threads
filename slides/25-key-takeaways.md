# Key takeaways

<v-clicks>

- Node.js is **never** single-threaded — even at startup it runs 11 threads
- **libuv thread pool** handles blocking I/O invisibly (file system, DNS, crypto)
- **worker_threads** is the API for CPU-bound JavaScript parallelism
- Each worker has its **own V8 heap** — communication requires clone, transfer, or shared memory
- `MessageChannel` gives you **any-to-any** thread communication, not just main↔worker
- **`SharedArrayBuffer` + `Atomics`** is the only true shared memory — use it carefully
- Always use a **worker pool** (piscina) in production — never spawn per-request
- Profile first with **Clinic.js** — don't reach for threads until you've proven the event loop is the bottleneck

</v-clicks>
