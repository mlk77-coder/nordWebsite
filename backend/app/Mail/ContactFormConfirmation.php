<?php

namespace App\Mail;

use App\Models\ContactForm;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactFormConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public $contactForm;
    public $booking;
    public $language;
    public function __construct(ContactForm $contactForm ,?ConsultationBooking $booking = null)
    {
        $this->contactForm = $contactForm;
        $this->language = $contactForm->language ?? 'en'; 
        $this->booking = $booking ?? $contactForm->consultationBooking;

    }

    /**
     * Build the message.
     */
    public function build()
    {
       $viewName = 'emails.contact-confirmation-en'; // Default view
        
        // Determine the view based on language
        if ($this->language === 'no') {
            $viewName = 'emails.contact-confirmation-no';
        } elseif ($this->language === 'da') {
            $viewName = 'emails.contact-confirmation-da';
        } elseif ($this->language === 'de') {
            $viewName = 'emails.contact-confirmation-de';
        } elseif ($this->language === 'sv') {
            $viewName = 'emails.contact-confirmation-sv';
        } elseif ($this->language === 'fi') {
            $viewName = 'emails.contact-confirmation-fi';
        } elseif ($this->language === 'fr')  {
            $viewName = 'emails.contact-confirmation-fr'; 
        }else {
            $viewName = 'emails.contact-confirmation-en';
        }

        // Set subject based on language
        $subject = $this->getSubjectByLanguage();

        return $this->subject($subject)
                    ->view($viewName)
                    ->replyTo('consultation@nordsafe-ehs.com')
                    ->with([
                        'contactForm' => $this->contactForm,
                         'booking' => $this->booking,
                        'language' => $this->language
                    ]);
    }
    
    /**
     * Get email subject based on language
     */
    private function getSubjectByLanguage(): string
    {
        switch ($this->language) {
            case 'no':
                return 'Takk for at du kontaktet oss - NordSafe EHS';
            case 'da':
                return 'Tak for din henvendelse - NordSafe EHS';
            case 'de':
                return 'Vielen Dank für Ihre Kontaktaufnahme - NordSafe EHS';
            case 'sv':
                return 'Tack för att du kontaktar oss - NordSafe EHS';
            case 'fi':
                return 'Kiitos yhteydenotostasi - NordSafe EHS';
            case 'fr':
                return 'Merci de nous avoir contactés - NordSafe EHS';
            case 'en':
            default:
                return 'Thank You for Contacting Us - NordSafe EHS';
        }
    }
    
}