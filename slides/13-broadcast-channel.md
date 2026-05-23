---
layout: two-cols
---

# `BroadcastChannel` API

&nbsp;

Less known, equally powerful.

This can be used to implement a simple Pub/Sub pattern.

All channels are identified by a global ID and each thread can subscribe to events.

::right::

```js

import { 
  BroadcastChannel, 
  isMainThread, 
  Worker 
} from 'node:worker_threads'

const channel = new BroadcastChannel('main')

if (isMainThread) {
  channel.onmessage = function (event) {
    console.log(event.data) // Will print 10 events
  }

  for (let n = 0; n < 10; n++) {
    new Worker(new URL(import.meta.url))
  }
} else {
  channel.postMessage('ready')
}

```
