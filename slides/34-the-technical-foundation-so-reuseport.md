# The technical foundation: `SO_REUSEPORT`

<v-clicks>

- **Kernel-level hash-based distribution**  
  Calculates a hash from source IP, port, destination IP, and port to select a worker.

- **Connection affinity and even distribution**  
  The same client always reaches the same worker. Zero coordination needed.

- **One flag enables it all**  
  Set `reusePort: true` on the HTTP server and the kernel handles the rest.

- **Available since Linux kernel 3.9 (April 2013)**  
  It fundamentally changes how connections are distributed.

</v-clicks>
<!-- SPEAKER: this is the mechanism behind Watt's linear scaling -->

