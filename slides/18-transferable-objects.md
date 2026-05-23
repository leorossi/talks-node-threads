# Transferable objects

<span></span>

Only specific types can be transferred (not cloned):

| Type | Notes |
|---|---|
| `ArrayBuffer` | Primary use case — raw binary memory |
| `MessagePort` | How channel endpoints move between threads |
| `FileHandle` | From `fs.promises.open()` |
| `ReadableStream` / `WritableStream` | WHATWG streams (Node 18+) |

<v-click>

**Why `MessagePort` must be transferred, not cloned:**  
A port has exactly one owner. Cloning would create two things both claiming to be the same endpoint — semantically invalid.

</v-click>
<!-- SPEAKER: neutering is not a bug, it's the guarantee — enforces single ownership -->
