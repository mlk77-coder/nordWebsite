<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConsultationBooking extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'contact_form_id',
        'date',
        'start_time',
        'end_time',
        'status',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'date' => 'date',
        'start_time' => 'datetime:H:i',
        'end_time' => 'datetime:H:i',
    ];


    /**
     * Relationship: booking belongs to a contact form
     */
    public function contactForm()
    {
        return $this->belongsTo(ContactForm::class);
    }
}
