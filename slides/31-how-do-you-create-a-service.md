# How do you create a service?

<span></span>

Conventions over configuration. **Ring a bell?**

Create a folder named after the service in the `web` folder then create a ``package.json`` file with some values like in the snippet below.

```json
{
  "private": true,
  "type": "module",
  "main": "index.js",
  "dependencies": {
    "@platformatic/node": "^2.44.0"
  }
}
```