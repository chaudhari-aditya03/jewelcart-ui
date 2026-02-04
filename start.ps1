# Quick Start Script - Run both Frontend and Backend

Write-Host ""
Write-Host "🚀 Starting LuxeAura Jewelry Shop..." -ForegroundColor Cyan
Write-Host ""

# Start Backend in a new terminal
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

Start-Sleep -Seconds 3

# Start Frontend in current terminal
Write-Host "Starting Frontend Development Server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Backend: http://localhost:5000" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host ""

npm run dev
