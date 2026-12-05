// Starts the Fastify API and the Vite frontend together.
// Output is prefixed so you can tell which server logged what, and Ctrl+C
// stops the whole tree on both Windows and POSIX.

import { spawn, spawnSync } from "node:child_process"
import path from "node:path"
import { createInterface } from "node:readline"
import { fileURLToPath } from "node:url"

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const targets = [
  { name: "api", cwd: path.join(rootDir, "backend") },
  { name: "web", cwd: rootDir },
]

const children = new Map()
let shuttingDown = false
let exitCode = 0

function killTree(child) {
  if (!child.pid) return

  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    })
    return
  }

  try {
    process.kill(-child.pid, "SIGTERM")
  } catch {
    child.kill("SIGTERM")
  }
}

function stopAll() {
  if (shuttingDown) return
  shuttingDown = true

  for (const child of children.values()) killTree(child)

  // Give taskkill/SIGTERM a moment, then make sure the command returns.
  setTimeout(() => process.exit(exitCode), 250)
}

function pipeOutput(stream, name) {
  const lines = createInterface({ input: stream })
  lines.on("line", (line) => process.stdout.write(`[${name}] ${line}\n`))
}

for (const target of targets) {
  const child = spawn("corepack pnpm dev", {
    cwd: target.cwd,
    shell: true,
    stdio: ["ignore", "pipe", "pipe"],
    detached: process.platform !== "win32",
    env: process.env,
  })

  children.set(target.name, child)
  pipeOutput(child.stdout, target.name)
  pipeOutput(child.stderr, target.name)

  child.on("error", (error) => {
    process.stderr.write(`[${target.name}] failed to start: ${error.message}\n`)
    exitCode = 1
    stopAll()
  })

  child.on("exit", (code, signal) => {
    if (shuttingDown) return
    process.stderr.write(
      `[${target.name}] stopped (${signal ?? `exit ${code}`}); shutting down the rest.\n`,
    )
    exitCode = code ?? 1
    stopAll()
  })
}

process.on("SIGINT", stopAll)
process.on("SIGTERM", stopAll)
