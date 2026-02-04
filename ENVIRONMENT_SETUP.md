# Environment Configuration Guide

## Quick Setup

### 1. Backend Environment (.env)

Location: `backend/.env`

**Required Variables:**
```env
# REQUIRED: Update your MySQL password here
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE

# REQUIRED: Change this for production
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long

# Optional: Only needed for Stripe payments
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

**All Variables:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=jewelry_shop
DB_PORT=3306

# JWT Secret - MUST CHANGE IN PRODUCTION
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
JWT_EXPIRE=7d

# Stripe Configuration (Optional)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Admin Default Credentials (for initial setup)
ADMIN_EMAIL=admin@luxeaura.com
ADMIN_PASSWORD=Admin@123456
```

### 2. Frontend Environment (.env)

Location: `.env` (root folder)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🔒 Security Best Practices

### JWT Secret
**Development:**
```env
JWT_SECRET=luxeaura_jwt_secret_key_2024_development
```

**Production:**
Generate a strong secret:
```powershell
# PowerShell - Generate random string
[Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))
```

Or use:
```env
JWT_SECRET=9a7f5d2e8b4c1a6f3e8d2b5c7a4f1e9d6b3c8a5f2e7d4b1c9a6f3e8d2b5c7a4f
```

### Database Password
**Never use empty password in production!**

Strong password example:
```env
DB_PASSWORD=MyStr0ng!DB#P@ssw0rd$2024
```

## 📝 Environment Files Checklist

### Before Running Application:

#### Backend (.env)
- [ ] `DB_PASSWORD` set to your MySQL password
- [ ] `JWT_SECRET` changed from default
- [ ] `ADMIN_EMAIL` updated (optional)
- [ ] `ADMIN_PASSWORD` updated (optional)
- [ ] `STRIPE_SECRET_KEY` added (if using Stripe)

#### Frontend (.env)
- [ ] `VITE_API_URL` points to correct backend URL

## 🌍 Different Environments

### Development (Local)
```env
# backend/.env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
FRONTEND_URL=http://localhost:5173
```

### Production
```env
# backend/.env
NODE_ENV=production
PORT=5000
DB_HOST=your-database-host.com
FRONTEND_URL=https://yourdomain.com
JWT_SECRET=your-very-strong-production-secret
```

## 🔄 Switching Environments

### PowerShell Script
Create `set-env.ps1`:
```powershell
param(
    [Parameter(Mandatory=$true)]
    [ValidateSet('development', 'production')]
    [string]$Environment
)

if ($Environment -eq 'development') {
    Copy-Item "backend/.env.development" -Destination "backend/.env"
    Copy-Item ".env.development" -Destination ".env"
} else {
    Copy-Item "backend/.env.production" -Destination "backend/.env"
    Copy-Item ".env.production" -Destination ".env"
}

Write-Host "Environment set to: $Environment" -ForegroundColor Green
```

Usage:
```powershell
.\set-env.ps1 -Environment development
.\set-env.ps1 -Environment production
```

## 🧪 Testing Configuration

### Verify Backend .env
```powershell
cd backend
Get-Content .env
```

### Verify Frontend .env
```powershell
Get-Content .env
```

### Test Database Connection
```powershell
cd backend
node -e "require('dotenv').config(); console.log('DB Config:', {host: process.env.DB_HOST, user: process.env.DB_USER, database: process.env.DB_NAME})"
```

## ❌ Common Mistakes

### 1. Wrong File Location
❌ `backend/backend/.env` (nested)
✅ `backend/.env`

### 2. Extra Spaces
❌ `DB_PASSWORD = mypassword`
✅ `DB_PASSWORD=mypassword`

### 3. Quotes
❌ `DB_PASSWORD="mypassword"`
✅ `DB_PASSWORD=mypassword`

Note: Quotes are optional but if your password has spaces, use them.

### 4. Missing Variables
❌ Commenting out required variables
✅ Keep all required variables uncommented

### 5. Git Commit
❌ Committing `.env` file to Git
✅ `.env` is in `.gitignore`
✅ Commit `.env.example` only

## 🔐 Sensitive Information

**Never commit these to Git:**
- `DB_PASSWORD`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- Production credentials

**Safe to commit:**
- `.env.example` (template)
- Port numbers
- Database names (in example)
- Application URLs (in example)

## 📋 Environment Variable Templates

### Minimal Configuration
```env
# backend/.env (minimal)
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

### Full Configuration
```env
# backend/.env (complete)
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=jewelry_shop
DB_PORT=3306
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret
FRONTEND_URL=http://localhost:5173
ADMIN_EMAIL=admin@luxeaura.com
ADMIN_PASSWORD=Admin@123456
```

## 🚀 Production Deployment

### Environment Variables on Hosting Platform

**Heroku:**
```bash
heroku config:set DB_PASSWORD=your_password
heroku config:set JWT_SECRET=your_secret
```

**AWS/DigitalOcean:**
Add to `.env` file on server or use environment variable UI

**Vercel/Netlify:**
Add in project settings → Environment Variables

## ✅ Verification Checklist

Before starting the application:

- [ ] Backend `.env` file exists in `backend/` folder
- [ ] Frontend `.env` file exists in root folder
- [ ] Database password is set correctly
- [ ] JWT secret is changed from default
- [ ] No syntax errors in .env files
- [ ] No extra spaces around `=`
- [ ] All required variables are present
- [ ] `.env` is in `.gitignore`

## 🆘 Troubleshooting

### "Cannot read environment variable"
**Solution:** Check file location and variable name

### "Database connection failed"
**Solution:** Verify `DB_PASSWORD` in `backend/.env`

### "JWT secret not defined"
**Solution:** Ensure `JWT_SECRET` is set in `backend/.env`

### "CORS error"
**Solution:** Check `FRONTEND_URL` matches your frontend port

### Changes not reflecting
**Solution:** Restart the server after changing .env

## 📞 Quick Help

**View current backend config:**
```powershell
cd backend
node -e "require('dotenv').config(); console.log(process.env)" | Select-String "DB_|JWT_|STRIPE_"
```

**Check if MySQL password works:**
```powershell
mysql -u root -p
# Enter your password
# If it works, use the same in DB_PASSWORD
```

---

**After configuring, run:** `.\install.ps1` or `npm run setup-db` in backend folder
