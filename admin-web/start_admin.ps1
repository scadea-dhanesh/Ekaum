# Start Admin Web App
# This will run on port 3001 to avoid conflict with backend (port 3000)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "BSLND Admin Web Panel" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Installing dependencies (if needed)..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    npm install
}

Write-Host ""
Write-Host "Starting admin web app on http://localhost:3001" -ForegroundColor Green
Write-Host "Backend should be running on http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Login Credentials:" -ForegroundColor Cyan
Write-Host "  Email:    admin@admin.com" -ForegroundColor White
Write-Host "  Password: Admin@123" -ForegroundColor White
Write-Host ""

npm start

