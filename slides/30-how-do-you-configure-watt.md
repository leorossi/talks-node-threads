# How do you configure Watt?

<span></span>

An easy to understand configuration file is all you need. Create it with `wattpm init`.

```json
{
  "$schema": "https://schemas.platformatic.dev/wattpm/3.54.0.json",
  "server": {
    "hostname": "127.0.0.1",
    "port": 3000
  },
  "logger": {
    "level": "error"
  },
  "autoload": {
    "path": "web"
  },
  "watch": true
}

```