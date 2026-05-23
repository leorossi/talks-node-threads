# Common pitfalls

<div style="font-size: 14px;">
<v-clicks>

**1. Using worker_threads for I/O-bound work**  
The event loop already handles this. Workers add overhead with no benefit.

**2. Forgetting `transferList` for `MessagePort`**  
The port gets cloned → runtime error. Always transfer ports explicitly.

**3. Setting `UV_THREADPOOL_SIZE` too high**  
Each thread is an OS thread with its own stack (~1MB). 128 threads = 128MB just in stacks.

**4. Race conditions with `SharedArrayBuffer`**  
Any non-atomic read-modify-write on shared memory is a data race. Use `Atomics.*` for every shared mutation.

**5. Not pooling workers**  
Spawning a Worker per HTTP request → memory grows unbounded under load.

**6. Blocking `Atomics.wait()` on the main thread**  
`Atomics.wait()` blocks the OS thread entirely — forbidden on the main thread in browsers, strongly discouraged in Node.js. Use `Atomics.waitAsync()` instead.

</v-clicks>
</div>

<!-- SPEAKER: pitfall 6 is subtle — waitAsync returns a Promise so it plays nicely with the event loop -->
