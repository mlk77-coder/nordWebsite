<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class TicketClosedNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $ticket;
    public $previousStatus;

    public function __construct(Ticket $ticket, $previousStatus)
    {
        $this->ticket = $ticket;
        $this->previousStatus = $previousStatus;
    }

    public function build()
    {
        return $this->subject('Ticket Status Updated - NordSafe EHS')
                    ->view('emails.ticket-closed-notification') // Make sure this path is correct
                    ->with([
                        'ticket' => $this->ticket,
                        'previousStatus' => $this->previousStatus,
                    ]);
    }
}