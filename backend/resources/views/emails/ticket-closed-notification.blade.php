<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Ticket Status Updated</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #f8f9fa; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .footer { background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; }
        .info-box { background: #f1f1f1; padding: 15px; margin: 10px 0; border-radius: 5px; }
        .ticket-id { 
            background: #e9ecef; 
            padding: 15px; 
            margin: 20px 0; 
            border-left: 4px solid #007bff;
            font-weight: bold;
            text-align: center;
            font-size: 18px;
        }
        .status-change { 
            background: #fff3cd; 
            padding: 20px; 
            margin: 20px 0; 
            border-left: 4px solid #ffc107;
            text-align: center;
        }
        .status-open { color: #dc3545; font-weight: bold; }
        .status-under-processing { color: #fd7e14; font-weight: bold; }
        .status-closed { color: #198754; font-weight: bold; }
        .highlight { background: #d4edda; padding: 10px; border-radius: 5px; margin: 10px 0; }
        .previous-status { color: #6c757d; text-decoration: line-through; }
        .current-status { color: #198754; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Ticket Status Updated</h1>
            <p>A ticket status has been changed in the system</p>
        </div>
        
        <div class="content">
            <!-- Ticket ID at the top for quick reference -->
            <div class="ticket-id">
                Ticket ID: CMP-{{ $ticket->id }}
            </div>

            <!-- Status Change Highlight -->
            <div class="status-change">
                <h3>📋 Status Update</h3>  <!-- Fixed emoji -->
                <p><strong>Ticket status has been changed from</strong></p>
                <p class="previous-status">{{ ucfirst($previousStatus) }}</p>
                <p><strong>to</strong></p>
                <p class="current-status">{{ ucfirst($ticket->status) }}</p>
                <p><small>Updated: {{ $ticket->updated_at->format('F j, Y \a\t g:i A') }}</small></p>
            </div>

            <div class="info-box">
                <h3>Ticket Information:</h3>
                <p><strong>Client Name:</strong> {{ $ticket->client_name }}</p>
                <p><strong>Client Email:</strong> {{ $ticket->client_email }}</p>
                @if($ticket->responsable_person)
                <p><strong>Responsible Person:</strong> {{ $ticket->responsable_person }}</p>
                @endif
            </div>

            <div class="info-box">
                <h3>Problem Details:</h3>
                <p><strong>Problem Description:</strong><br>{{ $ticket->problem_description }}</p>
            </div>

            <div class="info-box">
                <h3>Current Status:</h3>
                @php
                    $statusClass = '';
                    switch($ticket->status) {
                        case 'open':
                            $statusClass = 'status-open';
                            break;
                        case 'under processing':
                            $statusClass = 'status-under-processing';
                            break;
                        case 'closed':
                            $statusClass = 'status-closed';
                            break;
                    }
                @endphp
                <p><strong>Current Status:</strong> <span class="{{ $statusClass }}">{{ ucfirst($ticket->status) }}</span></p>
                <p><strong>Previous Status:</strong> <span class="previous-status">{{ ucfirst($previousStatus) }}</span></p>
            </div>

            <div class="info-box">
                <h3>Timeline:</h3>
                <p><strong>Ticket Created:</strong> {{ $ticket->created_at->format('F j, Y \a\t g:i A') }}</p>
                <p><strong>Last Updated:</strong> {{ $ticket->updated_at->format('F j, Y \a\t g:i A') }}</p>
            </div>

            @if($ticket->status === 'closed')
            <div class="highlight">
                <h3>✅ Ticket Resolution</h3>  <!-- Added emoji -->
                <p>This ticket has been marked as closed. The issue has been resolved.</p>
                <p><strong>Note:</strong> The client has been notified about this status change.</p>
            </div>
            @endif

            <p><strong>Next Steps:</strong> 
                @if($ticket->status === 'open')
                    This ticket requires immediate attention and assignment.
                @elseif($ticket->status === 'under processing')
                    This ticket is currently being processed. Monitor progress regularly.
                @elseif($ticket->status === 'closed')
                    This ticket is now closed. No further action required.
                @endif
            </p>

        </div>
        
        <div class="footer">
            <p>This email was automatically generated by NordSafe EHS Ticket System.</p>
            <p>&copy; {{ date('Y') }} NordSafe EHS. All rights reserved.</p>
        </div>
    </div>
</body>
</html>