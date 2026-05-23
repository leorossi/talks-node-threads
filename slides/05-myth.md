# The myth

<v-click>

> "Node.js is single-threaded"

**Partly true.** Your JavaScript runs on one thread.

**Mostly false.** Everything underneath does not.

<img src="../assets/node-threads.png" style="margin: 0 auto; max-height: 15rem;" />

A freshly started Node.js process (zero user code) already has **11 threads**.

</v-click>
<!-- SPEAKER: ask the audience how many threads they think Node starts with -->
