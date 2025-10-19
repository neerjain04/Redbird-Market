# RedBird Markets - Development Environment Restart Script
# This script ensures Firebase Functions are restarted with the new Stripe configuration

Write-Host "🚀 Restarting RedBird Markets Development Environment..." -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: Please run this from the RedBird Markets root directory" -ForegroundColor Red
    exit 1
}

# Kill existing Firebase emulator processes
Write-Host "🔄 Stopping existing Firebase processes..." -ForegroundColor Yellow
Get-Process -Name "java" -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*firebase*" } | Stop-Process -Force
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*firebase*" } | Stop-Process -Force

# Wait for processes to stop
Start-Sleep -Seconds 2

# Check Stripe configuration
Write-Host "🔍 Checking Stripe configuration..." -ForegroundColor Cyan
$envPath = "functions\.env"
if (Test-Path $envPath) {
    $envContent = Get-Content $envPath
    $stripeKey = ($envContent | Where-Object { $_ -like "STRIPE_SECRET_KEY=*" }) -replace "STRIPE_SECRET_KEY=", ""
    
    if ($stripeKey -eq "sk_test_51234567890abcdef" -or $stripeKey -eq "sk_test_51SFhzL2Up9HuCPAZ_REPLACE_WITH_ACTUAL_KEY_FROM_STRIPE_DASHBOARD") {
        Write-Host "⚠️  WARNING: Stripe secret key needs to be updated!" -ForegroundColor Red
        Write-Host "   Please update functions\.env with your real Stripe test key from:" -ForegroundColor Yellow
        Write-Host "   https://dashboard.stripe.com/test/apikeys" -ForegroundColor Yellow
        Write-Host ""
    } else {
        Write-Host "✅ Stripe secret key is configured" -ForegroundColor Green
    }
} else {
    Write-Host "❌ Error: functions\.env file not found!" -ForegroundColor Red
    exit 1
}

# Start Firebase emulators in background
Write-Host "🔥 Starting Firebase Functions emulator..." -ForegroundColor Cyan
Start-Process -FilePath "firebase" -ArgumentList "emulators:start", "--only", "functions" -WindowStyle Minimized

# Wait for Firebase to start
Write-Host "⏱️  Waiting for Firebase emulators to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start React development server
Write-Host "⚛️  Starting React development server..." -ForegroundColor Cyan
Write-Host "   Opening http://localhost:3000..." -ForegroundColor Gray
Start-Process -FilePath "npm" -ArgumentList "start"

Write-Host ""
Write-Host "✅ Development environment started!" -ForegroundColor Green
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "   Firebase Functions: http://localhost:5001" -ForegroundColor Cyan
Write-Host ""
Write-Host "🧪 To test seller onboarding:" -ForegroundColor Yellow
Write-Host "   1. Sign up/login with an @ilstu.edu email" -ForegroundColor White
Write-Host "   2. Navigate to Seller Dashboard" -ForegroundColor White
Write-Host "   3. Complete seller onboarding process" -ForegroundColor White
Write-Host ""
Write-Host "📋 Next steps if Stripe is still not working:" -ForegroundColor Magenta
Write-Host "   1. Get your Stripe test secret key from dashboard.stripe.com" -ForegroundColor White
Write-Host "   2. Update functions\.env file" -ForegroundColor White
Write-Host "   3. Run this script again" -ForegroundColor White
