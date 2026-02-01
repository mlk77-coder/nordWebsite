<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ComplaintNotificationClient extends Mailable
{
    use Queueable, SerializesModels;

    public $ticket_obj;
    // public $language;

    public function __construct(Ticket $ticket_obj)
    {
        $this->ticket_obj = $ticket_obj;
        //$this->language = $contactForm->language ?? 'en'; 
    }

    /**
     * Build the message.
     */
    public function build()
    {
       $viewName = 'emails.ticket-notification-client'; // Default view
        // Determine the view based on language
        // if ($this->language === 'no') {
        //     $viewName = 'emails.contact-confirmation-no';
        // } elseif ($this->language === 'da') {
        //     $viewName = 'emails.contact-confirmation-da';
        // } elseif ($this->language === 'de') {
        //     $viewName = 'emails.contact-confirmation-de';
        // } elseif ($this->language === 'sv') {
        //     $viewName = 'emails.contact-confirmation-sv';
        // } elseif ($this->language === 'fi') {
        //     $viewName = 'emails.contact-confirmation-fi';
        // } else {
        //     $viewName = 'emails.contact-confirmation-en'; // English default
        // }

        // Set subject based on language
        //$subject = $this->getSubjectByLanguage();

        return $this->subject('Thank You for Contacting Us - NordSafe EHS')
                    ->view($viewName)
                    ->replyTo('support@nordsafe-ehs.com')
                    ->with([
                        'ticket' => $this->ticket_obj
                        // 'language' => $this->language
                    ]);
    }
    
    /**
     * Get email subject based on language
     */
    // private function getSubjectByLanguage(): string
    // {
    //     switch ($this->language) {
    //         case 'no':
    //             return 'Takk for at du kontaktet oss - NordSafe EHS';
    //         case 'da':
    //             return 'Tak for din henvendelse - NordSafe EHS';
    //         case 'de':
    //             return 'Vielen Dank für Ihre Kontaktaufnahme - NordSafe EHS';
    //         case 'sv':
    //             return 'Tack för att du kontaktar oss - NordSafe EHS';
    //         case 'fi':
    //             return 'Kiitos yhteydenotostasi - NordSafe EHS';
    //         case 'en':
    //         default:
    //             return 'Thank You for Contacting Us - NordSafe EHS';
    //     }
    // }
    
}