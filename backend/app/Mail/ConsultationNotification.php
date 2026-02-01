<?php

namespace App\Mail;

use App\Models\ContactForm;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ConsultationNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $contactForm;

    public function __construct(ContactForm $contactForm)
    {
        $this->contactForm = $contactForm;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('new coming consultation - NordSafe EHS')
                    ->view('emails.admin-notification')
                    ->with(['contactForm' => $this->contactForm]);
    }
}