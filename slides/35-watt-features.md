# Watt features

<span></span>

<div style="font-size: 16px;">
<v-click>
<div class="flex items-start gap-3 mb-2">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="w-6 h-6 mt-0.5 text-orange-400 flex-shrink-0" fill="currentColor"><path d="M0 224c0 17.7 14.3 32 32 32s32-14.3 32-32c0-53 43-96 96-96H309.3l-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L309.3 64H160C71.6 64 0 135.6 0 224zm512 64c0-17.7-14.3-32-32-32s-32 14.3-32 32c0 53-43 96-96 96H202.7l73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L202.7 448H352c88.4 0 160-71.6 160-160z"/></svg>
  <div>
    <strong>Process Orchestration</strong>
    <ul>
      <li><strong>Automatic restart of crashed processes</strong> — Worker failures are detected and restarted automatically without manual intervention.</li>
      <li><strong>Graceful shutdown handling</strong> — Coordinated shutdown ensures requests complete before workers terminate.</li>
      <li><strong>Health monitoring and metrics</strong> — Built-in monitoring tracks worker health and performance metrics in real-time.</li>
    </ul>
  </div>
</div>

</v-click>

<v-click>
<div class="flex items-start gap-3 mb-2">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="w-6 h-6 mt-0.5 text-red-400 flex-shrink-0" fill="currentColor"><path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/></svg>
  <div>
    <strong>Automatic Health Restarts</strong>
    <ul>
      <li><strong>Event loop failure detection</strong> — Monitors event loop health. Detects unresponsive workers.</li>
      <li><strong>Heap exhaustion handling</strong> — Detects memory issues before they crash the entire pod.</li>
      <li><strong>Zero downtime restart</strong> — Failed workers are replaced in-place. Others are unaffected.</li>
    </ul>
  </div>
</div>
</v-click>

<v-click>
<div class="flex items-start gap-3 mb-2">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="w-6 h-6 mt-0.5 text-blue-400 flex-shrink-0" fill="currentColor"><path d="M448 80v48c0 44.2-100.3 80-224 80S0 172.2 0 128V80C0 35.8 100.3 0 224 0S448 35.8 448 80zM393.2 214.7c20.8-7.4 39.9-16.9 54.8-28.6V288c0 44.2-100.3 80-224 80S0 332.2 0 288V186.1c14.9 11.8 34 21.2 54.8 28.6C99.7 230.7 159.5 240 224 240s124.3-9.3 169.2-25.3zM0 346.1c14.9 11.8 34 21.2 54.8 28.6C99.7 390.7 159.5 400 224 400s124.3-9.3 169.2-25.3c20.8-7.4 39.9-16.9 54.8-28.6V432c0 44.2-100.3 80-224 80S0 476.2 0 432V346.1z"/></svg>
  <div>
    <strong>Shared HTTP Cache</strong>
    <ul>
      <li><strong>Cross-worker cache sharing</strong> — All workers access the same cache. No duplicate cache entries across processes.</li>
      <li><strong>Reduces redundant requests</strong> — Cached responses are reused across all workers, minimizing backend load.</li>
      <li><strong>Improves response times</strong> — Cache hits serve responses instantly without processing overhead.</li>
    </ul>
  </div>
</div>
</v-click>
</div>
