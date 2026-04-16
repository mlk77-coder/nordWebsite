<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Mail\RegistrationConfirmation;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestRegistrationEmail extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:registration-email {email?}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send a test registration confirmation email';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $email = $this->argument('email') ?? 'test@example.com';
        
        $this->info('Creating test user...');
        
        // Create a test user with sample data
        $user = new User([
            'name' => 'John Doe',
            'email' => $email,
            'password' => bcrypt('password123'),
            'role' => 'ticket',
            'company_name' => 'Acme Corporation',
            'company_address' => '123 Business Street, Suite 100',
            'company_city' => 'Oslo',
            'company_country' => 'Norway',
            'company_phone' => '+47 123 45 678',
            'registration_valid_until' => now()->addYear(),
        ]);
        
        $this->info('Sending registration email to: ' . $email);
        
        try {
            Mail::to($email)->send(new RegistrationConfirmation($user));
            $this->info('✓ Email sent successfully!');
            $this->line('');
            $this->line('Check your email inbox or mail logs.');
            
            if (config('mail.default') === 'log') {
                $this->warn('Mail driver is set to "log". Check storage/logs/laravel.log');
            }
        } catch (\Exception $e) {
            $this->error('✗ Failed to send email: ' . $e->getMessage());
            return 1;
        }
        
        return 0;
    }
}
