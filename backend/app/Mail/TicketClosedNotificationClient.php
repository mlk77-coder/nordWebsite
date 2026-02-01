<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class TicketClosedNotificationClient extends Mailable
{
    use Queueable, SerializesModels;

    public $ticket;

    public function __construct(Ticket $ticket_obj)
    {
        $this->ticket = $ticket_obj;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('update ticket status - NordSafe EHS')
                    ->view('emails.ticket-closed-notification-client')
                    ->with(['ticket' => $this->ticket]);
    }
}