---
layout: two-cols
---

# Piscina

&nbsp;

It is a powerful NPM module which provides an easy to use API.

A Piscina instance dynamically adjusts the number of workers to the maximum number of parallelism available on the machine.

All the messaging and synchronization is managed so you focus on the core logic.

https://www.npmjs.com/package/piscina

::right::

<div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 2rem;">


```js
// Main thread

import { Piscina } from 'piscina'

const piscina = new Piscina({
filename: new URL(
    './worker.mjs', import.meta.url
).href
})

const result = await piscina.run({ a: 4, b: 6 })
console.log(result) // Prints 10
```

```js
// Worker thread (./worker.mjs)

export default ({ a, b }) => {
    return a + b
}
```


</div>
