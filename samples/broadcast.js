import { 
    BroadcastChannel, 
    isMainThread, 
    Worker 
  } from 'node:worker_threads'
  
  const channel = new BroadcastChannel('main')
  
  if (isMainThread) {
    let count = 0
    channel.onmessage = function (event) {
      count++
      console.log(event.data, count) // Will print 10 events
    }
  
    for (let n = 0; n < 10; n++) {
      new Worker(new URL(import.meta.url))
    }
  } else {
    channel.postMessage('ready')
  }