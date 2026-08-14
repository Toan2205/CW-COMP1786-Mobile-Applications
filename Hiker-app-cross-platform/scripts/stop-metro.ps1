$ErrorActionPreference = 'Stop'

$connections = Get-NetTCPConnection -LocalPort 8081 -State Listen -ErrorAction SilentlyContinue

if (-not $connections) {
    Write-Host 'Metro is not running. Port 8081 is already free.' -ForegroundColor Green
    exit 0
}

$stoppedAny = $false

foreach ($processId in ($connections.OwningProcess | Select-Object -Unique)) {
    $process = Get-CimInstance Win32_Process -Filter "ProcessId=$processId"
    $commandLine = $process.CommandLine

    if ($commandLine -match 'react-native|metro') {
        Stop-Process -Id $processId -Force
        Write-Host "Stopped Metro process $processId." -ForegroundColor Green
        $stoppedAny = $true
    } else {
        Write-Error "Port 8081 is used by a non-Metro process (PID $processId). It was not stopped."
    }
}

if (-not $stoppedAny) {
    exit 1
}
