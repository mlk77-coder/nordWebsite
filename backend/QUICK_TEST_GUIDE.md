# Quick Test Guide - Registration Email

## 🚀 Fastest Way to Test

### Step 1: Run Migration
```bash
php artisan migrate
```

### Step 2: Configure Email (Choose One)

**For Quick Testing (No Real Email):**
```bash
# In your .env file, set:
MAIL_MAILER=log
```

**For Real Email Testing with Mailtrap:**
```bash
# In your .env file, set:
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS="noreply@nordsafe-ehs.com"
MAIL_FROM_NAME="NordSafe EHS"
```

### Step 3: Clear Config
```bash
php artisan config:clear
```

### Step 4: Test the Email

**Option A - Using Test Command (Easiest):**
```bash
php artisan test:registration-email your-email@example.com
```

**Option B - Using API Request:**
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "company_name": "Test Company",
    "company_address": "123 Street",
    "company_city": "Oslo",
    "company_country": "Norway",
    "company_phone": "+47 123 45 678",
    "registration_valid_until": "2027-12-31"
}'
```

## 📧 Where to Check the Email

- **If using log driver:** Check `storage/logs/laravel.log`
- **If using Mailtrap:** Check your Mailtrap inbox
- **If using Gmail:** Check your Gmail inbox

## ✅ What You Should See

The email will include:
- Subject: "Your Registration Is Confirmed"
- Customer name
- All company details filled during registration
- Registration valid until date
- Support email: support@nordsafe-ehs.com
- Professional HTML formatting

## 🔧 Troubleshooting

**Email not sending?**
```bash
# Clear config and cache
php artisan config:clear
php artisan cache:clear

# Check logs
tail -f storage/logs/laravel.log
```

**Need to test again?**
```bash
# Delete test user
php artisan tinker
>>> \App\Models\User::where('email', 'test@example.com')->delete();
```

That's it! 🎉
