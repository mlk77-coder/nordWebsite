<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ComplaintNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $ticket_obj;

    public function __construct(Ticket $ticket_obj)
    {
        $this->ticket_obj = $ticket_obj;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('new coming ticket - NordSafe EHS')
                    ->view('emails.ticket-notification')
                    ->with(['ticket_obj' => $this->ticket_obj]);
    }
}