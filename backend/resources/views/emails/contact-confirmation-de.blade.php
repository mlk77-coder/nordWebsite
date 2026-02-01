<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Bestätigung des Kontaktformulars</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #f8f9fa; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .consultation-id { 
            background: #e9ecef; 
            padding: 15px; 
            margin: 20px 0; 
            border-left: 4px solid #007bff;
            font-weight: bold;
        }
        .footer { background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; }
        
        
        
        .consultation-details { 
            background: #e9ecef; 
            padding: 20px; 
            margin: 20px 0; 
            border-radius: 5px;
            border-left: 4px solid #007bff;
        }
        .detail-row { margin: 10px 0; }
        .detail-label { font-weight: bold; display: inline-block; width: 120px; }
        .consultation-id { 
            background: #007bff; 
            color: white;
            padding: 15px; 
            margin: 20px 0; 
            border-radius: 5px;
            font-weight: bold;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Vielen Dank für Ihre Kontaktaufnahme!</h1>
        </div>
        
        <div class="content">
            <p>Sehr geehrte/r {{ $contactForm->name }},</p>
            
            <p>Vielen Dank, dass Sie mit uns Kontakt aufgenommen haben.</p>
            
            <p>Wir haben Ihre Nachricht erfolgreich erhalten und ein Mitglied unseres Teams wurde beauftragt, Ihre Anfrage umgehend zu prüfen.</p>
            
            <p>Wir werden uns sobald wie möglich mit einer detaillierten Antwort bei Ihnen melden, sobald unsere Überprüfung abgeschlossen ist.</p>
            
            <p>Vielen Dank, dass Sie uns kontaktiert haben.</p>
            
            <div class="consultation-details">
                <h3>Consultation Details:</h3>
                <div class="detail-row">
                    <span class="detail-label">Date:</span> {{ $booking ? \Carbon\Carbon::parse($booking->date)->format('F j, Y') : 'Not scheduled' }}
                </div>
                <div class="detail-row">
                    <span class="detail-label">Time:</span> {{ $booking ? \Carbon\Carbon::parse($booking->start_time)->format('g:i A') . ' - ' . \Carbon\Carbon::parse($booking->end_time)->format('g:i A') : 'Not scheduled' }}
                </div>
                <div class="detail-row">
                    <span class="detail-label">Service:</span> {{ $contactForm->service_type }}
                </div>
                <div class="detail-row">
                    <span class="detail-label">Company:</span> {{ $contactForm->company }}
                </div>
            </div>
            
            
            
            <!-- Consultation ID Section -->
            <div class="consultation-id">
                Consultation ID: MSG-{{ $contactForm->id }}
            </div>
            
            <p>Mit freundlichen Grüßen, Support Team</p>
        </div>
        
        <div class="footer">
            <p>&copy; {{ date('Y') }} NordSafe-EHS. Alle Rechte vorbehalten.</p>
        </div>
    </div>
</body>
</html>