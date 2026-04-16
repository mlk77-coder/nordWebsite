<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'company_name',
        'company_address',
        'company_phone',
        'company_country',
        'company_city',
        'registration_valid_until',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'registration_valid_until' => 'date',
    ];
    
    // Add helper methods
    public function isAdmin()
    {
        return $this->role === 'admin';
    }
    
    public function isTicketUser()
    {
        return $this->role === 'ticket';
    }    

}