#!/usr/bin/env node

const fs = require('fs')
const { spawnSync } = require('child_process')

const assetsCheck = 'minecraft-assets/data/1.21.11/blocks_textures.json'
const assetsRepo = 'https://github.com/jabez007/minecraft-assets.git'

if (fs.existsSync(assetsCheck)) process.exit(0)

if (fs.existsSync('.git')) {
  const result = spawnSync('git', ['submodule', 'update', '--init', '--recursive'], { stdio: 'inherit' })
  if (result.status === 0 && fs.existsSync(assetsCheck)) process.exit(0)
}

fs.rmSync('minecraft-assets', { recursive: true, force: true })

const clone = spawnSync('git', ['clone', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', 'master', assetsRepo, 'minecraft-assets'], { stdio: 'inherit' })
if (clone.status !== 0) process.exit(clone.status || 1)

const sparse = spawnSync('git', ['-C', 'minecraft-assets', 'sparse-checkout', 'set', 'data'], { stdio: 'inherit' })
if (sparse.status !== 0) process.exit(sparse.status || 1)

if (!fs.existsSync(assetsCheck)) {
  console.error(`Could not load ${assetsCheck}`)
  process.exit(1)
}
