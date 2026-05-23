# How do you write a service?

1. Create a simple Node.js application
Export a `build` or `create` function which returns a supported HTTP application.

2. You can omit `listen`.
Watt will automatically invoke listen for entrypoint only. Other services are not exposed.

3. Use the mesh network via `fetch`.
Each service is internally reachable on the `http://[SERVICE].plt.local` domain.