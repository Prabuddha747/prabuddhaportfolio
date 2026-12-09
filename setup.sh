#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

printf '\n== Prabuddha Portfolio: environment setup ==\n'

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install Node.js 20 LTS or newer, then run ./setup.sh again."
  echo "Recommended: https://nodejs.org/"
  exit 1
fi

NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "Node.js 20 or newer is required. Current version: $(node --version)"
  echo "If you use nvm, run: nvm install 20 && nvm use 20"
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "npm was not found. Reinstall Node.js 20 LTS or newer."
  exit 1
fi

# Create the frontend environment file without overwriting existing settings.
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
else
  echo "Keeping existing .env"
fi

# Install project dependencies.
if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

printf '\nSetup complete. Starting the Vite development server...\n'
printf 'To stop the server, press Ctrl+C.\n\n'
npm run dev
