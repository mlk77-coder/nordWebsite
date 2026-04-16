# 🎯 START HERE - Registration Email Setup

## Quick 3-Step Setup

### Step 1: Run Migration ⚙️
```bash
php artisan migrate
```

### Step 2: Configure Email 📧

Open your `.env` file and add:

```env
MAIL_MAILER=log
MAIL_FROM_ADDRESS="noreply@nordsafe-ehs.com"
MAIL_FROM_NAME="NordSafe EHS"
```

Then clear config:
```bash
php artisan config:clear
```

### Step 3: Test It! 🚀

**Option 1 - Preview in Browser:**
```
http://localhost:8000/preview-registration-email
```

**Option 2 - Send Test Email:**
```bash
php artisan test:registration-email your-email@example.com
```

**Option 3 - Test via API:**
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "company_name": "Test Company",
    "company_city": "Oslo",
    "company_country": "Norway"
}'
```

## 📧 Where to Find the Email

Since we're using `MAIL_MAILER=log`, check:
```
storage/logs/laravel.log
```

## 🎨 What You'll See

The email includes:
- ✅ Subject: "Your Registration Is Confirmed"
- ✅ Customer name: "Dear John Doe"
- ✅ Company details in a styled box
- ✅ Registration valid until date
- ✅ Support email link
- ✅ Professional NordSafe EHS branding

## 🔄 For Production

When ready for production, update `.env` to use real SMTP:

```env
MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host.com
MAIL_PORT=587
MAIL_USERNAME=your-username
MAIL_PASSWORD=your-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="noreply@nordsafe-ehs.com"
MAIL_FROM_NAME="NordSafe EHS"
```

## 📚 More Info

- **Detailed Testing:** See `TEST_REGISTRATION_EMAIL.md`
- **Quick Reference:** See `QUICK_TEST_GUIDE.md`
- **Full Summary:** See `REGISTRATION_EMAIL_SUMMARY.md`

---

**That's it! You're ready to go! 🎉**
