# The Heap

<span></span>

Every JS value you create lives here.

```js
const obj = { name: "Node.js" }   // → heap
const arr = [1, 2, 3]             // → heap
function fn() {}                  // → heap (Code Space)
let x = 42                        // → stack (primitive in call frame)

const v8 = require('v8')
console.log(v8.getHeapStatistics())
// { used_heap_size, total_heap_size, heap_size_limit, ... }
```

<v-click>

V8 divides the heap into regions:

| Space | What lives there | GC strategy |
|---|---|---|
| New Space (Nursery) | Short-lived objects | Scavenge — fast, frequent |
| Old Space | Promoted survivors | Mark-Sweep-Compact |
| Code Space | JIT-compiled machine code | — |
| Large Object Space | Objects > 256 KB | Never moved |

</v-click>
<!-- SPEAKER: the heap matters because every worker thread gets its OWN — segues into worker_threads -->
