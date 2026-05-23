---
layout: two-cols
---

# `MessageChannel`

`new MessageChannel()` creates **two linked MessagePorts**.  
It has no methods of its own — the ports are the API.

```js
const { 
  Worker,
  MessageChannel
} = require('worker_threads')

const { port1, port2 } = new MessageChannel()

const worker = new Worker('./worker.js', {
  workerData: { port: port2 },
  transferList: [port2]  // ← must transfer, not clone
})

port1.on('message', msg => {
  console.log('from worker:', msg)
})

port1.postMessage({ task: 'compute', input: 100 })
```

::right::



<div style="margin-top: 3rem; margin-left: 3rem;">

<v-click>

**`parentPort` vs `MessageChannel`**

| | `parentPort` | `MessageChannel` |
|---|---|---|
| Created by | Node.js | You |
| Parties | Main ↔ Worker | Any two |
| Count | One per worker | Unlimited |
| Transferable | No | Yes |

</v-click>
<v-click>

Use `MessageChannel` when you need:
- Worker → Worker (no relay)
- Multiple channels to one worker
- Dynamic channels post-startup

</v-click>

</div>

<!-- SPEAKER: forgetting transferList is the silent perf bug — port gets cloned and fails at runtime -->
