# RedBird Markets Development Starter
# This script starts both Firebase emulators and the React app in one command

Write-Host "🚀 Starting RedBird Markets Development Environment..." -ForegroundColor Green
Write-Host ""
Write-Host "   This will start:" -ForegroundColor Gray
Write-Host "   � Firebase Emulators (yellow text)" -ForegroundColor Yellow
Write-Host "   ⚛️  React App (cyan text)" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Once running, you'll have:" -ForegroundColor Gray
Write-Host "   📦 Emulators UI: http://localhost:4000" -ForegroundColor Yellow
Write-Host "   🌐 Your App: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

# Start both emulators and React app
npm run dev
