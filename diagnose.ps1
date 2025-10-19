# RedBird Markets - Diagnostic & Health Check Script
# This script verifies all configurations and tests Firebase connectivity

Write-Host "🔍 RedBird Markets - System Diagnostics" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: Please run this from the RedBird Markets root directory" -ForegroundColor Red
    exit 1
}

# 1. Check Node.js and npm versions
Write-Host "📦 Node.js Environment:" -ForegroundColor Cyan
node --version
npm --version
Write-Host ""

# 2. Check Firebase CLI
Write-Host "🔥 Firebase CLI:" -ForegroundColor Cyan
try {
    firebase --version
    Write-Host "✅ Firebase CLI installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Firebase CLI not found - install with: npm install -g firebase-tools" -ForegroundColor Red
}
Write-Host ""

# 3. Check project configuration files
Write-Host "📋 Configuration Files:" -ForegroundColor Cyan

$configFiles = @(
    @{Path=".env.local"; Required=$true; Description="Frontend environment variables"},
    @{Path="functions\.env"; Required=$true; Description="Backend environment variables"},
    @{Path="firebase.json"; Required=$true; Description="Firebase project configuration"},
    @{Path="src\services\firebase.js"; Required=$true; Description="Firebase SDK configuration"}
)

foreach ($file in $configFiles) {
    if (Test-Path $file.Path) {
        Write-Host "✅ $($file.Path) - $($file.Description)" -ForegroundColor Green
    } else {
        Write-Host "❌ $($file.Path) - $($file.Description) [MISSING]" -ForegroundColor Red
    }
}
Write-Host ""

# 4. Check Stripe configuration
Write-Host "💳 Stripe Configuration:" -ForegroundColor Cyan

# Check frontend Stripe key
if (Test-Path ".env.local") {
    $envLocal = Get-Content ".env.local"
    $frontendKey = ($envLocal | Where-Object { $_ -like "REACT_APP_STRIPE_PUBLISHABLE_KEY=*" }) -replace "REACT_APP_STRIPE_PUBLISHABLE_KEY=", ""
    
    if ($frontendKey -and $frontendKey.StartsWith("pk_test_")) {
        Write-Host "✅ Frontend publishable key configured: $($frontendKey.Substring(0,20))..." -ForegroundColor Green
    } else {
        Write-Host "❌ Frontend publishable key missing or invalid" -ForegroundColor Red
    }
} else {
    Write-Host "❌ .env.local file missing" -ForegroundColor Red
}

# Check backend Stripe key
if (Test-Path "functions\.env") {
    $envFunctions = Get-Content "functions\.env"
    $backendKey = ($envFunctions | Where-Object { $_ -like "STRIPE_SECRET_KEY=*" }) -replace "STRIPE_SECRET_KEY=", ""
    
    if ($backendKey -eq "sk_test_51234567890abcdef" -or $backendKey -like "*REPLACE_WITH_ACTUAL_KEY*") {
        Write-Host "⚠️  Backend secret key is placeholder - NEEDS UPDATE" -ForegroundColor Yellow
        Write-Host "   Get real key from: https://dashboard.stripe.com/test/apikeys" -ForegroundColor Yellow
    } elseif ($backendKey -and $backendKey.StartsWith("sk_test_")) {
        Write-Host "✅ Backend secret key configured: $($backendKey.Substring(0,20))..." -ForegroundColor Green
    } else {
        Write-Host "❌ Backend secret key missing or invalid" -ForegroundColor Red
    }
} else {
    Write-Host "❌ functions\.env file missing" -ForegroundColor Red
}
Write-Host ""

# 5. Check Firebase Functions dependencies
Write-Host "🔧 Firebase Functions Dependencies:" -ForegroundColor Cyan
if (Test-Path "functions\package.json") {
    $functionsPackage = Get-Content "functions\package.json" | ConvertFrom-Json
    $requiredDeps = @("firebase-functions", "firebase-admin", "stripe", "cors")
    
    foreach ($dep in $requiredDeps) {
        if ($functionsPackage.dependencies.$dep) {
            Write-Host "✅ $dep installed" -ForegroundColor Green
        } else {
            Write-Host "❌ $dep missing" -ForegroundColor Red
        }
    }
    
    # Check if functions dependencies are installed
    if (Test-Path "functions\node_modules") {
        Write-Host "✅ Functions node_modules exists" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Functions dependencies not installed - run: cd functions && npm install" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ functions\package.json missing" -ForegroundColor Red
}
Write-Host ""

# 6. Check React dependencies
Write-Host "⚛️  React Dependencies:" -ForegroundColor Cyan
if (Test-Path "node_modules") {
    Write-Host "✅ React node_modules exists" -ForegroundColor Green
} else {
    Write-Host "⚠️  React dependencies not installed - run: npm install" -ForegroundColor Yellow
}
Write-Host ""

# 7. Test Firebase connectivity
Write-Host "🌐 Firebase Connectivity Test:" -ForegroundColor Cyan
try {
    firebase projects:list 2>$null | Out-Null
    Write-Host "✅ Firebase authenticated and accessible" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Firebase authentication issue - run: firebase login" -ForegroundColor Yellow
}
Write-Host ""

# 8. Port availability check
Write-Host "🔌 Port Availability:" -ForegroundColor Cyan
$ports = @(3000, 5001, 9099, 8080)
foreach ($port in $ports) {
    $connection = Test-NetConnection -ComputerName "localhost" -Port $port -WarningAction SilentlyContinue
    if ($connection.TcpTestSucceeded) {
        Write-Host "⚠️  Port $port is in use" -ForegroundColor Yellow
    } else {
        Write-Host "✅ Port $port available" -ForegroundColor Green
    }
}
Write-Host ""

# Summary and recommendations
Write-Host "📋 SUMMARY & NEXT STEPS:" -ForegroundColor Magenta
Write-Host "========================" -ForegroundColor Magenta

# Check critical issues
$criticalIssues = @()

if (!(Test-Path ".env.local")) { $criticalIssues += "Missing .env.local file" }
if (!(Test-Path "functions\.env")) { $criticalIssues += "Missing functions\.env file" }

# Check Stripe config
if (Test-Path "functions\.env") {
    $envContent = Get-Content "functions\.env"
    $stripeKey = ($envContent | Where-Object { $_ -like "STRIPE_SECRET_KEY=*" }) -replace "STRIPE_SECRET_KEY=", ""
    if ($stripeKey -eq "sk_test_51234567890abcdef" -or $stripeKey -like "*REPLACE_WITH_ACTUAL_KEY*") {
        $criticalIssues += "Stripe secret key needs to be updated"
    }
}

if ($criticalIssues.Count -eq 0) {
    Write-Host "✅ All configurations look good! Ready to start development." -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 To start the application:" -ForegroundColor Cyan
    Write-Host "   .\restart-dev.ps1" -ForegroundColor White
} else {
    Write-Host "❌ Critical issues found:" -ForegroundColor Red
    foreach ($issue in $criticalIssues) {
        Write-Host "   • $issue" -ForegroundColor Yellow
    }
    Write-Host ""
    Write-Host "🔧 Fix these issues first, then run .\restart-dev.ps1" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "📚 Documentation: Check README.md for detailed setup instructions" -ForegroundColor Gray
