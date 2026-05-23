# What those threads actually are

| Thread | Owned by | Purpose |
|---|---|---|
| Main thread | V8 + Event Loop | Runs your JavaScript |
| libuv thread pool (×4) | libuv | Blocking I/O, DNS, crypto |
| V8 task runners (×2) | V8 | GC, JIT compilation tasks |
| Inspector thread | Node.js | DevTools / `--inspect` |
| Signal handler | libuv | OS signal processing |

Default total: **11 threads** before you write a single line of code.

Configurable: `UV_THREADPOOL_SIZE` (default 4, max 1024)

<!-- SPEAKER: UV_THREADPOOL_SIZE is the first tuning knob most people don't know about -->
