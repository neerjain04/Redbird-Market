# RedBird Market - Production Deployment Script
Write-Host "🚀 Deploying RedBird Market to Production..." -ForegroundColor Green
Write-Host ""

# Ensure we're in the right directory
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: Please run this from the RedBird Market root directory" -ForegroundColor Red
    exit 1
}

# Check Firebase authentication
Write-Host "🔐 Checking Firebase authentication..." -ForegroundColor Cyan
try {
    $projects = firebase projects:list 2>$null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Firebase not authenticated. Please run: firebase login" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Firebase authenticated" -ForegroundColor Green
} catch {
    Write-Host "❌ Firebase CLI not found or not authenticated" -ForegroundColor Red
    Write-Host "   Please install Firebase CLI: npm install -g firebase-tools" -ForegroundColor Yellow
    Write-Host "   Then authenticate: firebase login" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "📋 Production Deployment Summary:" -ForegroundColor Magenta
Write-Host "   • Building React app for production" -ForegroundColor White
Write-Host "   • Deploying to Firebase Hosting" -ForegroundColor White  
Write-Host "   • Deploying Firebase Functions" -ForegroundColor White
Write-Host "   • Updating Firestore security rules" -ForegroundColor White
Write-Host "   • Your app will be live at: https://redbird-market.web.app" -ForegroundColor White
Write-Host ""

$confirmation = Read-Host "Continue with production deployment? (y/N)"
if ($confirmation -ne 'y' -and $confirmation -ne 'Y') {
    Write-Host "❌ Deployment cancelled" -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "🏗️  Starting production build and deployment..." -ForegroundColor Magenta

# Run production deployment
npm run prod