// files
const fs = require("fs")
const path = require("path")

// network
const https = require("https")
const http = require("http")
const http2 = require("http2")
const net = require("net")
const dgram = require("dgram")
const dns = require("dns")
const tls = require("tls")

// process & OS
const os = require("os")
const process = require("process")
const cluster = require("cluster")
const worker_threads = require("worker_threads")

// events & streams
const EventEmitter = require("events")
const stream = require("stream")
const streamPromises = require("stream/promises")
const readline = require("readline")
const crypto = require("crypto")

// utilities & helpers
const util = require("util")
const assert = require("assert")
const buffer = require("buffer")
const querystring = require("querystring")
const url = require("url")
const string_decoder = require("string_decoder")

// debugging & performance
const perf_hooks = require("perf_hooks")
const inspector = require("inspector")
const trace_events = require("trace_events")

// compression & binary
const zlib = require("zlib")
const v8 = require("v8")

// child processes
const child_process = require("child_process")

// timers
const timers = require("timers")
const timersPromises = require("timers/promises")

// other utilities
const vm = require("vm")
const repl = require("repl")
const async_hooks = require("async_hooks")

//test installation
const test = "inbuilt-js is installed successfully!";

// names and descriptions of all the modules
const getImportNames = {
    fs: "File system operations - read, write, delete files and directories",
    path: "File and directory path manipulation utilities",
    https: "HTTPS client and server functionality",
    http: "HTTP client and server functionality",
    http2: "HTTP/2 client and server implementation",
    net: "TCP/IPC server and client for network communication",
    dgram: "UDP datagram sockets for network communication",
    dns: "DNS lookup and name resolution",
    tls: "TLS/SSL encrypted communication",
    os: "Operating system information and utilities",
    process: "Information and control over current Node.js process",
    cluster: "Create child processes to handle load across CPU cores",
    worker_threads: "Run JavaScript in parallel using threads",
    EventEmitter: "Event-driven architecture and custom event handling",
    stream: "Handle streaming data - readable, writable, duplex, transform",
    streamPromises: "Promise-based utilities for stream pipelines",
    readline: "Read data from streams line-by-line (like stdin)",
    crypto: "Cryptographic functionality - hashing, encryption, signing",
    util: "Utility functions for debugging and formatting",
    assert: "Testing and assertion functions",
    buffer: "Binary data manipulation in memory",
    querystring: "Parse and format URL query strings",
    url: "URL parsing and resolution",
    string_decoder: "Decode buffer to strings properly handling multi-byte characters",
    perf_hooks: "Performance measurement and monitoring hooks",
    inspector: "Interact with V8 inspector for debugging",
    trace_events: "Trace event categories for performance monitoring",
    zlib: "Compression and decompression (gzip, deflate, brotli)",
    v8: "V8 engine specific utilities and heap statistics",
    child_process: "Spawn child processes and execute shell commands",
    timers: "Schedule functions with setTimeout, setInterval, setImmediate",
    timersPromises: "Promise-based timer functions",
    vm: "Execute JavaScript code in V8 virtual machine contexts",
    repl: "Read-Eval-Print-Loop interactive shell",
    async_hooks: "Track asynchronous resources and their lifecycles",
    test: "inbuilt-js is installed successfully!"
}

const inbuiltJs = {
    fs, path,
    https, http, http2, net, dgram, dns, tls,
    os, process, cluster, worker_threads,
    EventEmitter, stream, streamPromises, readline, crypto,
    util, assert, buffer, querystring, url, string_decoder,
    perf_hooks, inspector, trace_events,
    zlib, v8,
    child_process,
    timers, timersPromises,
    vm, repl, async_hooks, getImportNames, test
}

module.exports = inbuiltJs