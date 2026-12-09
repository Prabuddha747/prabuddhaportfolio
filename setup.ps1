$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

Write-Host "`n== Prabuddha Portfolio: environment setup ==" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js is not installed. Install Node.js 20 LTS or newer from https://nodejs.org/ and rerun setup.ps1."
}

$nodeMajor = [int](node -p "Number(process.versions.node.split('.')[0])")
if ($nodeMajor -lt 20) {
  throw "Node.js 20 or newer is required. Current version: $(node --version). Update Node.js and rerun setup.ps1."
}

if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Write-Host "Created .env from .env.example"
} else {
  Write-Host "Keeping existing .env"
}

if (Test-Path "package-lock.json") {
  npm ci
} else {
  npm install
}

Write-Host "`nSetup complete. Starting the Vite development server..." -ForegroundColor Green
Write-Host "To stop the server, press Ctrl+C.`n"
npm run dev
