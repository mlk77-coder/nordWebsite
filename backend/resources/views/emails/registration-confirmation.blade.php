<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Registration Is Confirmed</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            border-bottom: 3px solid #007bff;
        }
        .content {
            padding: 30px 20px;
        }
        .company-details {
            background-color: #f8f9fa;
            padding: 20px;
            margin: 20px 0;
            border-left: 4px solid #007bff;
        }
        .company-details h3 {
            margin-top: 0;
            color: #007bff;
        }
        .detail-row {
            margin: 10px 0;
            padding: 5px 0;
        }
        .detail-label {
            font-weight: bold;
            color: #555;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 14px;
        }
        .support-link {
            color: #007bff;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>NordSafe EHS</h1>
    </div>
    
    <div class="content">
        <p><strong>Subject: Your Registration Is Confirmed</strong></p>
        
        <p>Dear {{ $user->name }},</p>
        
        <p>Thank you for registering with NordSafe EHS.</p>
        
        <div class="company-details">
            <h3>Details of Company:</h3>
            
            @if($user->company_name)
            <div class="detail-row">
                <span class="detail-label">Company Name:</span> {{ $user->company_name }}
            </div>
            @endif
            
            @if($user->company_address)
            <div class="detail-row">
                <span class="detail-label">Address:</span> {{ $user->company_address }}
            </div>
            @endif
            
            @if($user->company_city)
            <div class="detail-row">
                <span class="detail-label">City:</span> {{ $user->company_city }}
            </div>
            @endif
            
            @if($user->company_country)
            <div class="detail-row">
                <span class="detail-label">Country:</span> {{ $user->company_country }}
            </div>
            @endif
            
            @if($user->company_phone)
            <div class="detail-row">
                <span class="detail-label">Phone:</span> {{ $user->company_phone }}
            </div>
            @endif
            
            <div class="detail-row">
                <span class="detail-label">Email:</span> {{ $user->email }}
            </div>
        </div>
        
        <p>Your account has been successfully created. You can now access the platform and start using our services.</p>
        
        @if($user->registration_valid_until)
        <p><strong>Your registration valid until date: {{ \Carbon\Carbon::parse($user->registration_valid_until)->format('F d, Y') }}</strong></p>
        @endif
        
        <p>For further information; please reach out to our support team:<br>
        <a href="mailto:support@nordsafe-ehs.com" class="support-link">support@nordsafe-ehs.com</a></p>
        
        <div class="footer">
            <p>Best regards,<br>
            <strong>NordSafe EHS</strong></p>
        </div>
    </div>
</body>
</html>
