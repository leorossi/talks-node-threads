# When to use what

```
Is the work I/O-bound?
  └─ YES → async/await + event loop. You're done.
       Node.js + libuv already handles this efficiently.

Is the work CPU-bound?
  └─ YES → worker_threads

       Do I process many tasks?
         └─ YES → worker pool
         └─ NO  → single Worker, terminate when done

       Do I need shared mutable state?
         └─ YES → SharedArrayBuffer + Atomics
         └─ NO  → postMessage (clone or transfer)

       Do threads need to talk directly?
         └─ YES → MessageChannel (worker-to-worker)
         └─ NO  → parentPort is enough
```

<!-- SPEAKER: this decision tree is the practical takeaway — everything else is how to implement it -->
