<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class DatabaseBackup extends Command
{
    protected $signature = 'db:backup';
    protected $description = 'Create database backup';

    public function handle()
    {
        $this->logInfo('Database backup process started');
        
        $filename = "backup-" . date('Y-m-d_H-i-s') . ".sql";
        $backupPath = storage_path('app/backups/' . $filename);
        
        $this->logInfo("Backup file: {$filename}");

        // Ensure directory exists
        if (!is_dir(dirname($backupPath))) {
            $this->logInfo('Creating backups directory');
            mkdir(dirname($backupPath), 0755, true);
        }

        $command = sprintf(
            'mariadb-dump --host=%s --user=%s --password=%s %s > %s',
            config('database.connections.mysql.host'),
            config('database.connections.mysql.username'),
            config('database.connections.mysql.password'),
            config('database.connections.mysql.database'),
            $backupPath
        );

        $this->logInfo('Executing mysqldump command');
        $this->logDebug("Command: " . str_replace(config('database.connections.mysql.password'), '***', $command));

        $returnVar = NULL;
        $output = NULL;
        exec($command, $output, $returnVar);

        if ($returnVar === 0) {
            $this->logInfo('mysqldump completed successfully');
            $this->logDebug("Output: " . implode(', ', $output));
            
            // Check if file was created
            if (!file_exists($backupPath)) {
                $this->logError('Backup file was not created after mysqldump');
                $this->error('Backup file was not created');
                return 1;
            }

            $fileSize = filesize($backupPath);
            $this->logInfo("Backup file created. Size: " . $this->formatBytes($fileSize));

            // Compress the file
            $this->logInfo('Compressing backup file');
            exec("gzip {$backupPath}", $compressOutput, $compressReturnVar);

            if ($compressReturnVar === 0) {
                $compressedPath = $backupPath . '.gz';
                $compressedSize = file_exists($compressedPath) ? filesize($compressedPath) : 0;
                
                $this->logInfo("Backup compressed successfully. Compressed size: " . $this->formatBytes($compressedSize));
                $this->logInfo("Compression ratio: " . ($fileSize > 0 ? round(($compressedSize / $fileSize) * 100, 2) : 0) . "%");
                $this->info("Backup created: {$filename}.gz");
                
                // Clean old backups (keep 7 days)
                $this->cleanOldBackups();
            } else {
                $this->logError('Backup compression failed', ['output' => $compressOutput, 'return_var' => $compressReturnVar]);
                $this->error('Backup compression failed');
                return 1;
            }
        } else {
            $this->logError('mysqldump failed', [
                'return_var' => $returnVar,
                'output' => $output
            ]);
            $this->error('Backup failed with error code: ' . $returnVar);
            return 1;
        }

        $this->logInfo('Database backup process completed successfully');
        return 0;
    }

    private function cleanOldBackups()
    {
        $this->logInfo('Starting cleanup of old backups');
        
        $files = glob(storage_path('app/backups/*.sql.gz'));
        $this->logInfo("Found " . count($files) . " backup files");

        if (count($files) > 168) {
            natsort($files);
            $filesToDelete = array_slice($files, 0, count($files) - 168);
            
            $this->logInfo("Deleting " . count($filesToDelete) . " old backup(s)");
            
            $deletedCount = 0;
            foreach ($filesToDelete as $file) {
                if (unlink($file)) {
                    $this->logInfo("Deleted old backup: " . basename($file));
                    $deletedCount++;
                } else {
                    $this->logError("Failed to delete old backup: " . basename($file));
                }
            }
            
            $this->logInfo("Cleanup completed. Deleted {$deletedCount} file(s)");
            $this->info("Old backups cleaned. Deleted {$deletedCount} file(s)");
        } else {
            $this->logInfo('No old backups to clean - maximum 168 files');
            $this->info('No old backups to clean');
        }
    }

    private function logInfo($message)
    {
        $this->info($message);
        Log::info("DatabaseBackup: {$message}");
    }

    private function logError($message, $context = [])
    {
        $this->error($message);
        Log::error("DatabaseBackup: {$message}", $context);
    }

    private function logDebug($message)
    {
        // Only log debug in local environment or when debug is enabled
        if (config('app.debug')) {
            Log::debug("DatabaseBackup: {$message}");
        }
    }

    private function formatBytes($bytes, $precision = 2)
    {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];
        $bytes = max($bytes, 0);
        $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
        $pow = min($pow, count($units) - 1);
        $bytes /= pow(1024, $pow);

        return round($bytes, $precision) . ' ' . $units[$pow];
    }
}