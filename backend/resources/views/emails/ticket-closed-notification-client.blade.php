<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Your Support Ticket Has Been Closed</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f9f9f9;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #2c3e50, #3498db);
            padding: 30px 20px;
            text-align: center;
            color: #ffffff;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
        }
        .content {
            padding: 30px;
        }
        .greeting {
            font-size: 16px;
            margin-bottom: 20px;
            color: #555;
        }
        .section {
            margin: 25px 0;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 6px;
            border-left: 4px solid #3498db;
        }
        .section-title {
            color: #2c3e50;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 15px;
            border-bottom: 2px solid #e9ecef;
            padding-bottom: 8px;
        }
        .detail-item {
            margin: 8px 0;
            padding: 5px 0;
        }
        .detail-label {
            font-weight: 600;
            color: #555;
            display: inline-block;
            width: 140px;
        }
        .detail-value {
            color: #333;
        }
        .ticket-id {
            background: #e3f2fd;
            padding: 15px;
            border-radius: 6px;
            text-align: center;
            font-weight: 600;
            font-size: 18px;
            color: #1976d2;
            border: 1px solid #bbdefb;
            margin: 20px 0;
        }
        .status-closed {
            color: #27ae60;
            font-weight: 600;
            background: #e8f5e8;
            padding: 4px 12px;
            border-radius: 4px;
            border: 1px solid #c8e6c9;
        }
        .resolution-box {
            background: #e8f5e8;
            border-left: 4px solid #27ae60;
        }
        .support-box {
            background: #e3f2fd;
            border-left: 4px solid #2196f3;
        }
        .thank-you {
            text-align: center;
            font-style: italic;
            color: #666;
            margin: 30px 0 20px 0;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 6px;
        }
        .footer {
            background: #2c3e50;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #bdc3c7;
        }
        .footer a {
            color: #3498db;
            text-decoration: none;
        }
        .highlight {
            background: #fff3cd;
            padding: 12px;
            border-radius: 4px;
            border: 1px solid #ffeaa7;
            margin: 10px 0;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Support Ticket Closed</h1>
            <p>NordSafe EHS - Ticket Management System</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                <p>Dear {{ $ticket->client_name }},</p>
                <p>We would like to inform you that your support request submitted to NordSafe EHS has been reviewed, processed, and formally closed by our team. The details of your ticket are provided below for your reference.</p>
            </div>

            <!-- Ticket ID Highlight -->
            <div class="ticket-id">
                Ticket ID: CMP-{{ $ticket->id }}
            </div>

            <!-- Ticket Details -->
            <div class="section">
                <h3 class="section-title">Ticket Details</h3>
                <div class="detail-item">
                    <span class="detail-label">Ticket ID:</span>
                    <span class="detail-value">CMP-{{ $ticket->id }}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Submitted on:</span>
                    <span class="detail-value">{{ $ticket->created_at->format('F j, Y \a\t g:i A') }}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value"><span class="status-closed">Closed</span></span>
                </div>
                @if($ticket->responsable_person)
                <div class="detail-item">
                    <span class="detail-label">Responsible person:</span>
                    <span class="detail-value">{{ $ticket->responsable_person }}</span>
                </div>
                @endif
            </div>

            <!-- Resolution Summary -->
            <div class="section resolution-box">
                <h3 class="section-title">Resolution Summary</h3>
                <p>Your issue has been reviewed and addressed by our team.</p>
                <div class="highlight">
                    <strong>Need to Reopen?</strong><br>
                    If you believe the matter requires further attention or if additional support is needed, you may reopen the ticket by replying to support email.
                </div>
            </div>

            <!-- Additional Help -->
            <div class="section support-box">
                <h3 class="section-title">Need Additional Help?</h3>
                <div class="detail-item">
                    <span class="detail-label">Support Email:</span>
                    <span class="detail-value">
                        <a href="mailto:support@nordsafe-ehs.com" style="color: #2196f3; text-decoration: none;">
                            support@nordsafe-ehs.com
                        </a>
                    </span>
                </div>
            </div>

            <!-- Closing Message -->
            <div class="thank-you">
                <p>Thank you for choosing NordSafe EHS.</p>
                <p>We appreciate your trust in our services.</p>
            </div>
        </div>
        
        <div class="footer">
            <p>This email was automatically generated by NordSafe EHS Ticket System.</p>
            <p>&copy; {{ date('Y') }} NordSafe EHS. All rights reserved.</p>
        </div>
    </div>
</body>
</html>