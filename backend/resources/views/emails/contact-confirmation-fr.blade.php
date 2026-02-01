<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Confirmation du Formulaire de Contact</title>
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
            <h1>Merci de Nous Avoir Contactés !</h1>
        </div>
        
        <div class="content">
            <p>Cher(e) {{ $contactForm->name }},</p>
            
            <p>Merci de nous avoir contactés.</p>
            
            <p>Nous avons bien reçu votre message et un membre de notre équipe a été assigné pour examiner votre demande immédiatement.</p>
            
            <p>Nous vous répondrons avec une réponse détaillée dès que notre examen sera terminé.</p>
            
            <p>Merci de nous avoir contactés.</p>
            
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
            
            
            
            <!-- Section ID de Consultation -->
            <div class="consultation-id">
                ID de Consultation : MSG-{{ $contactForm->id }}
            </div>
            
            <p>Cordialement, L'Équipe de Support</p>
        </div>
        
        <div class="footer">
            <p>&copy; {{ date('Y') }} NordSafe-EHS. Tous droits réservés.</p>
        </div>
    </div>
</body>
</html>