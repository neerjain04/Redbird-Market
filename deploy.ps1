# RedBird Market Deployment Script
# This script builds and deploys your app to Firebase Hosting

Write-Host "🚀 Deploying RedBird Market to Firebase..." -ForegroundColor Green
Write-Host ""

# Check if there are uncommitted changes
$gitStatus = git status --porcelain
if ($gitStatus) {
    Write-Host "⚠️  You have uncommitted changes. Consider committing them first." -ForegroundColor Yellow
    Write-Host "   Uncommitted files:" -ForegroundColor Gray
    git status --short
    Write-Host ""
    $continue = Read-Host "Continue with deployment anyway? (y/N)"
    if ($continue -ne "y" -and $continue -ne "Y") {
        Write-Host "❌ Deployment cancelled." -ForegroundColor Red
        exit 1
    }
}

Write-Host "🔨 Building production version..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "📤 Deploying to Firebase Hosting..." -ForegroundColor Cyan
    firebase deploy --only hosting
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Deployment successful!" -ForegroundColor Green
        Write-Host "   🌐 Your site: https://redbird-market.web.app" -ForegroundColor Cyan
        Write-Host "   📊 Firebase Console: https://console.firebase.google.com/project/redbird-market" -ForegroundColor Gray
    } else {
        Write-Host "❌ Deployment failed!" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Build failed! Fix errors before deploying." -ForegroundColor Red
}