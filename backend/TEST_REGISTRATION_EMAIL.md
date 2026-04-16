# Testing Registration Email Notification

## Setup Steps

### 1. Run the Migration
First, apply the new migration to add company fields to the users table:

```bash
php artisan migrate
```

### 2. Configure Email Settings

You have several options for testing emails:

#### Option A: Using Mailtrap (Recommended for Testing)
1. Sign up for a free account at [Mailtrap.io](https://mailtrap.io)
2. Get your SMTP credentials from the inbox
3. Update your `.env` file:

```env
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="noreply@nordsafe-ehs.com"
MAIL_FROM_NAME="NordSafe EHS"
```

#### Option B: Using Gmail (For Real Testing)
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Update your `.env` file:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="noreply@nordsafe-ehs.com"
MAIL_FROM_NAME="NordSafe EHS"
```

#### Option C: Using Log Driver (Quick Testing)
For quick testing without actual email sending:

```env
MAIL_MAILER=log
```

Emails will be saved to `storage/logs/laravel.log`

### 3. Clear Configuration Cache
After updating `.env`:

```bash
php artisan config:clear
```

## Testing the Email

### Method 1: Using API Request (Postman/Insomnia/cURL)

**Endpoint:** `POST http://your-domain/api/register`

**Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Body (JSON):**
```json
{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "SecurePass123!",
    "password_confirmation": "SecurePass123!",
    "company_name": "Acme Corporation",
    "company_address": "123 Business Street",
    "company_city": "Oslo",
    "company_country": "Norway",
    "company_phone": "+47 123 45 678",
    "registration_valid_until": "2027-02-02"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "SecurePass123!",
    "password_confirmation": "SecurePass123!",
    "company_name": "Acme Corporation",
    "company_address": "123 Business Street",
    "company_city": "Oslo",
    "company_country": "Norway",
    "company_phone": "+47 123 45 678",
    "registration_valid_until": "2027-02-02"
}'
```

### Method 2: Using Tinker (Laravel Console)

```bash
php artisan tinker
```

Then run:
```php
use App\Models\User;
use App\Mail\RegistrationConfirmation;
use Illuminate\Support\Facades\Mail;

$user = User::create([
    'name' => 'Test User',
    'email' => 'test@example.com',
    'password' => bcrypt('password123'),
    'role' => 'ticket',
    'company_name' => 'Test Company Ltd',
    'company_address' => '456 Test Avenue',
    'company_city' => 'Bergen',
    'company_country' => 'Norway',
    'company_phone' => '+47 987 65 432',
    'registration_valid_until' => '2027-12-31'
]);

Mail::to($user->email)->send(new RegistrationConfirmation($user));
```

### Method 3: Create a Test Route (Temporary)

Add this to `routes/web.php`:

```php
Route::get('/test-registration-email', function () {
    $user = \App\Models\User::first();
    
    if (!$user) {
        return 'No users found. Create a user first.';
    }
    
    \Illuminate\Support\Facades\Mail::to($user->email)
        ->send(new \App\Mail\RegistrationConfirmation($user));
    
    return 'Registration email sent to ' . $user->email;
});
```

Then visit: `http://localhost:8000/test-registration-email`

## Expected Email Content

The email will contain:
- Subject: "Your Registration Is Confirmed"
- Personalized greeting with customer name
- Company details section showing all filled information
- Registration valid until date (if provided)
- Support contact information
- Professional styling with NordSafe EHS branding

## Troubleshooting

### Email not sending?
1. Check `.env` configuration
2. Run `php artisan config:clear`
3. Check `storage/logs/laravel.log` for errors
4. Verify SMTP credentials are correct

### Email in spam folder?
- This is normal for development/testing
- Use Mailtrap for testing to avoid spam issues
- For production, configure proper SPF/DKIM records

### Queue not processing?
If using queue driver for emails:
```bash
php artisan queue:work
```

## Clean Up After Testing

Remove test users:
```bash
php artisan tinker
```

```php
\App\Models\User::where('email', 'test@example.com')->delete();
```

Or truncate the users table:
```bash
php artisan tinker
```

```php
\App\Models\User::truncate();
```
