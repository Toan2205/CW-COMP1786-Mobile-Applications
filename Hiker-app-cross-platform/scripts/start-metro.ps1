$ErrorActionPreference = 'Stop'

$stopScript = Join-Path $PSScriptRoot 'stop-metro.ps1'
& $stopScript

Write-Host 'Starting a clean Metro server on port 8081...' -ForegroundColor Cyan

$reactNativeCli = Join-Path $PSScriptRoot '..\node_modules\react-native\cli.js'
& node $reactNativeCli start --reset-cache --max-workers 2 --port 8081
