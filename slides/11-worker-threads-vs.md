# `worker_threads` vs the alternatives

| | `worker_threads` | `cluster` | `child_process` |
|---|---|---|---|
| Isolation | Same process | Separate process | Separate process |
| Memory sharing | ✅ SharedArrayBuffer | ❌ | ❌ |
| Startup cost | Low (~ms) | High | High |
| Best for | CPU-bound JS | HTTP load balancing | Running other programs |
| Crash impact | Worker only * | Process only | Process only |
| Socket sharing | ❌ | ✅ | ✅ |

<v-click>

\* A hard crash in a worker (e.g. a native addon segfault) **can** take down the parent process.  
Use `--experimental-vm-modules` + process isolation for untrusted code.

</v-click>
<!-- SPEAKER

  - `worker_threads` runs inside the same process — low startup cost (milliseconds), can share memory via SharedArrayBuffer, ideal for CPU-bound JavaScript. A crash only takes down that worker, though a native addon segfault can still kill the parent.

  - `cluster` forks separate OS processes, each with its own V8 heap. Higher startup cost, no memory sharing, but workers can share server sockets making it the right tool for scaling HTTP servers across cores. A worker crash doesn't affect others.

  - `child_process` also spawns separate processes but is designed for running external programs (shell commands, other languages). Like cluster, it gets socket sharing but no shared memory. Not a fit for JS parallelism.

  The key distinction to stress: `worker_threads` is not a replacement for cluster when scaling an HTTP server — use cluster for that. 
  Use `worker_threads` when you need to offload heavy computation within your Node.js app without paying the process fork cost.
-->
