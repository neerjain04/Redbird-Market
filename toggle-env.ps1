# Toggle between emulator and production mode
# Usage: 
#   npm run dev:emulator  (for emulator mode)
#   npm run dev:prod      (for production mode)

param(
    [string]$mode
)

$envFile = ".env.local"
$content = Get-Content $envFile

if ($mode -eq "emulator") {
    $content = $content -replace "REACT_APP_USE_EMULATORS=false", "REACT_APP_USE_EMULATORS=true"
    Write-Host "✅ Switched to EMULATOR mode"
} elseif ($mode -eq "prod") {
    $content = $content -replace "REACT_APP_USE_EMULATORS=true", "REACT_APP_USE_EMULATORS=false"
    Write-Host "✅ Switched to PRODUCTION mode"
} else {
    Write-Host "Usage: .\toggle-env.ps1 emulator|prod"
    exit
}

$content | Set-Content $envFile
Write-Host "Restart your dev server (npm start) to apply changes"