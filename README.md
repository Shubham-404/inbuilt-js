# inbuilt-js

A comprehensive Node.js module that provides easy access to all built-in Node.js modules through a single import. No more remembering exact module names or typing multiple require statements!

## Installation

```bash
npm install inbuilt-js
```

## Features

- 🚀 Import all Node.js built-in modules from one place
- 📦 All modules exported with their conventional names
- 📖 Built-in documentation via `getImportNames` object
- ✅ Compatible with latest Node.js versions
- 🎯 Zero dependencies

## Usage

### Import Specific Modules

Instead of importing each module separately:

```javascript
// ❌ Old way
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const https = require("https");
```

Use inbuilt-js to import them all at once:

```javascript
// ✅ New way
const { fs, path, crypto, https } = require("inbuilt-js");

// Use them as normal
const data = fs.readFileSync("./file.txt", "utf8");
console.log(data);

const filePath = path.join(__dirname, "folder", "file.txt");
console.log(filePath);
```

### Import All Modules

```javascript
const inbuilt = require("inbuilt-js");

// Access any module
inbuilt.fs.readFile("./test.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Use path utilities
const fullPath = inbuilt.path.resolve("./folder/file.txt");

// Create a server
inbuilt.http.createServer((req, res) => {
  res.end("Hello World!");
}).listen(3000);
```

### Real-World Example (from test.js)

```javascript
const { fs, path } = require("./inbuilt-js");

// Read file synchronously
const data = fs.readFileSync("./test.txt", "utf8");
console.log(data);

// Work with paths
const fullPath = path.join(__dirname, "test.txt");
console.log(fullPath);
```

## Available Modules

All Node.js built-in modules are available:

### File System & Paths
- `fs` - File system operations
- `path` - Path manipulation utilities

### Network
- `http` - HTTP server and client
- `https` - HTTPS server and client
- `http2` - HTTP/2 implementation
- `net` - TCP/IPC networking
- `dgram` - UDP datagram sockets
- `dns` - DNS lookups
- `tls` - TLS/SSL encryption

### Process & System
- `os` - Operating system utilities
- `process` - Process information and control
- `cluster` - Multi-process clustering
- `worker_threads` - Thread-based parallelism

### Streams & Events
- `EventEmitter` - Event handling
- `stream` - Streaming data
- `streamPromises` - Promise-based stream utilities
- `readline` - Line-by-line reading

### Utilities
- `crypto` - Cryptographic functions
- `util` - Utility functions
- `assert` - Assertions for testing
- `buffer` - Binary data handling
- `querystring` - Query string parsing
- `url` - URL parsing
- `string_decoder` - String decoding

### Performance & Debugging
- `perf_hooks` - Performance monitoring
- `inspector` - V8 inspector
- `trace_events` - Trace events

### Compression & Binary
- `zlib` - Compression (gzip, deflate, brotli)
- `v8` - V8 engine utilities

### Child Processes
- `child_process` - Spawn child processes

### Timers
- `timers` - setTimeout, setInterval
- `timersPromises` - Promise-based timers

### Advanced
- `vm` - Virtual machine contexts
- `repl` - Interactive shell
- `async_hooks` - Async resource tracking

## Check Available Modules

Use the `getImportNames` object to see all available modules with descriptions:

```javascript
const { getImportNames } = require("inbuilt-js");

// See all available modules with descriptions
console.log(getImportNames);

// Output:
// {
//   fs: "File system operations - read, write, delete files and directories",
//   path: "File and directory path manipulation utilities",
//   https: "HTTPS client and server functionality",
//   ...
// }

// Check if a specific module is available
if (getImportNames.fs) {
  console.log("fs module:", getImportNames.fs);
}

// Get list of all module names
const moduleNames = Object.keys(getImportNames);
console.log(`Total modules: ${moduleNames.length}`);
console.log("Available:", moduleNames.join(", "));
```

## Benefits

1. **Cleaner Code**: Single import statement instead of multiple requires
2. **Consistency**: All modules use their conventional names
3. **Discoverability**: `getImportNames` helps you find what you need
4. **No Overhead**: Direct access to Node.js built-in modules (no wrapper code)
5. **Type-Safe**: Works with TypeScript (built-in types from @types/node)

## Examples

### File Operations
```javascript
const { fs, path } = require("inbuilt-js");

// Read file
const content = fs.readFileSync(path.join(__dirname, "data.txt"), "utf8");

// Write file
fs.writeFileSync("output.txt", "Hello World!");
```

### HTTP Server
```javascript
const { http } = require("inbuilt-js");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from inbuilt-js!");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

### Crypto Operations
```javascript
const { crypto } = require("inbuilt-js");

// Create hash
const hash = crypto.createHash("sha256");
hash.update("Hello World");
console.log(hash.digest("hex"));
```

### Working with Streams
```javascript
const { fs, stream } = require("inbuilt-js");

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);
```

## License

ISC

## Contributing

Contributions are welcome! This module stays up-to-date with Node.js built-in modules.
