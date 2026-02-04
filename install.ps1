# LuxeAura Jewelry Shop - Installation Script
# This script will help you set up the full-stack application

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                        ║" -ForegroundColor Cyan
Write-Host "║        LuxeAura Jewelry Shop - Setup Script           ║" -ForegroundColor Cyan
Write-Host "║        Full-Stack E-Commerce Installation              ║" -ForegroundColor Cyan
Write-Host "║                                                        ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "🔍 Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is NOT installed!" -ForegroundColor Red
    Write-Host "   Please install Node.js from: https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MySQL is installed
Write-Host "🔍 Checking MySQL..." -ForegroundColor Yellow
$mysqlService = Get-Service -Name "MySQL*" -ErrorAction SilentlyContinue

if ($mysqlService) {
    Write-Host "✅ MySQL service found: $($mysqlService.DisplayName)" -ForegroundColor Green
    if ($mysqlService.Status -eq "Running") {
        Write-Host "✅ MySQL is running" -ForegroundColor Green
    } else {
        Write-Host "⚠️  MySQL is not running. Starting MySQL..." -ForegroundColor Yellow
        Start-Service $mysqlService.Name
        Write-Host "✅ MySQL started" -ForegroundColor Green
    }
} else {
    Write-Host "⚠️  MySQL service not found. Please ensure MySQL is installed." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Step 1: Install Frontend Dependencies
Write-Host "📦 Step 1: Installing Frontend Dependencies..." -ForegroundColor Cyan
Write-Host ""

if (Test-Path "package.json") {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Frontend dependencies installed successfully" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "❌ package.json not found in root directory" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Step 2: Install Backend Dependencies
Write-Host "📦 Step 2: Installing Backend Dependencies..." -ForegroundColor Cyan
Write-Host ""

if (Test-Path "backend/package.json") {
    Set-Location backend
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Backend dependencies installed successfully" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install backend dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
    Set-Location ..
} else {
    Write-Host "❌ backend/package.json not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Step 3: Configure Database
Write-Host "🗄️  Step 3: Database Configuration" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Before setting up the database, please update the following:" -ForegroundColor Yellow
Write-Host "   1. Open: backend/.env" -ForegroundColor Yellow
Write-Host "   2. Update DB_PASSWORD with your MySQL root password" -ForegroundColor Yellow
Write-Host "   3. Save the file" -ForegroundColor Yellow
Write-Host ""

$response = Read-Host "Have you updated the database password in backend/.env? (y/n)"

if ($response -eq 'y' -or $response -eq 'Y') {
    Write-Host ""
    Write-Host "🚀 Setting up database..." -ForegroundColor Cyan
    Write-Host ""
    
    Set-Location backend
    npm run setup-db
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Database setup completed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "   Default Admin Credentials:" -ForegroundColor Yellow
        Write-Host "   Email: admin@luxeaura.com" -ForegroundColor Cyan
        Write-Host "   Password: Admin@123456" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "   ⚠️  IMPORTANT: Change the admin password after first login!" -ForegroundColor Red
    } else {
        Write-Host "❌ Database setup failed. Please check your MySQL credentials." -ForegroundColor Red
        Set-Location ..
        exit 1
    }
    
    Set-Location ..
} else {
    Write-Host ""
    Write-Host "⚠️  Please update backend/.env with your database password" -ForegroundColor Yellow
    Write-Host "   Then run: cd backend && npm run setup-db" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎉 Installation Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                                                        ║" -ForegroundColor Green
Write-Host "║              🚀 Ready to Start!                        ║" -ForegroundColor Green
Write-Host "║                                                        ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1️⃣  Start Backend (Terminal 1):" -ForegroundColor Yellow
Write-Host "     cd backend" -ForegroundColor White
Write-Host "     npm run dev" -ForegroundColor White
Write-Host "     Backend will run on: http://localhost:5000" -ForegroundColor Gray
Write-Host ""
Write-Host "  2️⃣  Start Frontend (Terminal 2):" -ForegroundColor Yellow
Write-Host "     npm run dev" -ForegroundColor White
Write-Host "     Frontend will run on: http://localhost:5173" -ForegroundColor Gray
Write-Host ""
Write-Host "  3️⃣  Access the application:" -ForegroundColor Yellow
Write-Host "     Customer: http://localhost:5173" -ForegroundColor White
Write-Host "     Admin: Login with admin@luxeaura.com" -ForegroundColor White
Write-Host ""
Write-Host "📚 For detailed documentation, see SETUP_GUIDE.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "Happy Selling! 💎✨" -ForegroundColor Magenta
Write-Host ""
