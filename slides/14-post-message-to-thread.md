---
layout: two-cols
---

# `postMessageToThread`

&nbsp;

This is only available in Node 22.5.0+.

The API enables for direct thread to thread communication without the need of using `MessageChannel`.

The recipient has to install a handler for the `process.workerMessage` event in order to receive messages.

::right::

<div style="margin-top: 4rem;">

```js

import { 
  isMainThread, 
  postMessageToThread, 
  threadId, 
  Worker 
} from 'node:worker_threads'

if (isMainThread) {
  for (let n = 0; n < 3; n++) {
    new Worker(new URL(import.meta.url))
  }
} else if (threadId === 1) {
  postMessageToThread(3, { message: 'ready' })
} else {
  process.on('workerMessage', (value, source) => {
    // Will print "1 -> 3: Ready"
    console.log(`${source} -> ${threadId}:`, value) 
  })
}
```


</div>
