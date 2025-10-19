# RedBird Markets - Clean Development Startup
Write-Host "🚀 Starting RedBird Markets Development Environment..." -ForegroundColor Green
Write-Host ""

# Ensure we're in the right directory
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: Please run this from the RedBird Markets root directory" -ForegroundColor Red
    exit 1
}

# Kill any existing processes
Write-Host "🧹 Cleaning up existing processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force 2>$null
Get-Process -Name "java" -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*firebase*" } | Stop-Process -Force 2>$null

# Wait for cleanup
Start-Sleep -Seconds 2

# Check configuration
Write-Host "✅ Configuration:" -ForegroundColor Cyan
Write-Host "   Mode: Development (Emulators)" -ForegroundColor White
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Firebase UI: http://localhost:4000" -ForegroundColor White
Write-Host "   Functions: http://localhost:5001" -ForegroundColor White
Write-Host ""

# Start development environment
Write-Host "🔥 Starting Firebase Emulators and React..." -ForegroundColor Magenta
npm run dev
