---
layout: image-right
image: ./assets/event_loop_in_javascript.webp
imageClass: 'object-contain'
backgroundSize: 100%
---

# The Event Loop

<v-click>
<span></span>

JavaScript is **single-threaded**: it can only do one thing at a time.  

Yet it handles network calls, timers and file reads without freezing.  

The **Event Loop** is the engine behind this. It runs forever, doing one simple thing:

> *"Is the call stack empty? If yes, grab the next callback from the queue and run it."*

One pass of this loop is called a **tick**.

</v-click>
