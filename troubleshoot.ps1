# RedBird Markets Troubleshooting Script
# This script helps diagnose and fix common development issues

Write-Host "🔧 RedBird Markets Troubleshooting" -ForegroundColor Green
Write-Host ""

# Check Firebase CLI
Write-Host "📋 Checking Firebase CLI..." -ForegroundColor Yellow
try {
    $firebaseVersion = firebase --version 2>$null
    Write-Host "   ✅ Firebase CLI: $firebaseVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Firebase CLI not found or not working" -ForegroundColor Red
    Write-Host "   💡 Run: npm install -g firebase-tools" -ForegroundColor Gray
}

# Check if logged into Firebase
Write-Host "🔐 Checking Firebase authentication..." -ForegroundColor Yellow
try {
    $whoami = firebase auth:print-info 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✅ Logged into Firebase" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  Not logged into Firebase" -ForegroundColor Yellow
        Write-Host "   💡 Run: firebase login" -ForegroundColor Gray
    }
} catch {
    Write-Host "   ❌ Could not check Firebase auth status" -ForegroundColor Red
}

# Check environment file
Write-Host "📄 Checking environment configuration..." -ForegroundColor Yellow
if (Test-Path ".env.local") {
    Write-Host "   ✅ .env.local file exists" -ForegroundColor Green
    
    $envContent = Get-Content ".env.local" -Raw
    if ($envContent -match "REACT_APP_USE_EMULATORS=true") {
        Write-Host "   ✅ Emulator mode enabled" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  Emulator mode not enabled" -ForegroundColor Yellow
        Write-Host "   💡 Set REACT_APP_USE_EMULATORS=true in .env.local" -ForegroundColor Gray
    }
} else {
    Write-Host "   ❌ .env.local file missing" -ForegroundColor Red
    Write-Host "   💡 Copy .env.example to .env.local and configure" -ForegroundColor Gray
}

# Check port availability
Write-Host "🔌 Checking port availability..." -ForegroundColor Yellow
$ports = @(3000, 4000, 5001, 8080, 9099, 9199)
foreach ($port in $ports) {
    $connection = Test-NetConnection -ComputerName "localhost" -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    if ($connection) {
        Write-Host "   ⚠️  Port $port is in use" -ForegroundColor Yellow
    } else {
        Write-Host "   ✅ Port $port is available" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "🎯 Quick Fix Commands:" -ForegroundColor Cyan
Write-Host "   npm run dev:clean    - Start fresh (no imported data)" -ForegroundColor Gray
Write-Host "   npm run dev          - Start with existing data" -ForegroundColor Gray
Write-Host "   firebase login       - Login to Firebase" -ForegroundColor Gray
Write-Host "   firebase emulators:start - Just emulators" -ForegroundColor Gray

Write-Host ""
Write-Host "📋 Common Solutions:" -ForegroundColor Cyan
Write-Host "   • If import fails: Use 'npm run dev:clean'" -ForegroundColor Gray
Write-Host "   • If ports busy: Close other Firebase instances" -ForegroundColor Gray
Write-Host "   • If auth errors: Check Firestore rules are permissive" -ForegroundColor Gray
