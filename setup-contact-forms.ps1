# Contact Forms Setup Script
# Run this after getting your Gmail app password

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Contact Forms Setup" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Step 1: Get Gmail App Password" -ForegroundColor Yellow
Write-Host "1. Go to: https://myaccount.google.com/apppasswords" -ForegroundColor White
Write-Host "2. Sign in to redbirdmarket.isu@gmail.com" -ForegroundColor White
Write-Host "3. Create app password for 'Mail'" -ForegroundColor White
Write-Host "4. Copy the 16-character password" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Have you generated the app password? (y/n)"

if ($continue -eq "y") {
    Write-Host ""
    Write-Host "Step 2: Enter App Password" -ForegroundColor Yellow
    $appPassword = Read-Host "Paste the 16-character Gmail app password" -AsSecureString
    $BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($appPassword)
    $password = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)
    
    Write-Host ""
    Write-Host "Step 3: Setting Firebase Config..." -ForegroundColor Yellow
    
    # Set Firebase config
    firebase functions:config:set gmail.email="redbirdmarket.isu@gmail.com" gmail.password="$password"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Firebase config set successfully!" -ForegroundColor Green
        Write-Host ""
        
        Write-Host "Step 4: Deploy Functions..." -ForegroundColor Yellow
        $deploy = Read-Host "Deploy functions now? (y/n)"
        
        if ($deploy -eq "y") {
            firebase deploy --only functions
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host ""
                Write-Host "====================================" -ForegroundColor Green
                Write-Host "✓ Setup Complete!" -ForegroundColor Green
                Write-Host "====================================" -ForegroundColor Green
                Write-Host ""
                Write-Host "Contact forms are now ready to use!" -ForegroundColor White
                Write-Host "Test them at:" -ForegroundColor White
                Write-Host "  - Contact Us page" -ForegroundColor Cyan
                Write-Host "  - Report Issue page" -ForegroundColor Cyan
            }
        }
    } else {
        Write-Host "✗ Failed to set Firebase config" -ForegroundColor Red
    }
} else {
    Write-Host ""
    Write-Host "Setup cancelled. Run this script again after generating the app password." -ForegroundColor Yellow
}
