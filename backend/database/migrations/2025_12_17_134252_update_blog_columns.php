<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up()
    {
        Schema::table('blogs', function (Blueprint $table) {
            // Add title columns for paragraphs
            $table->string('paragraph1_title')->nullable()->after('language');
            $table->string('paragraph2_title')->nullable()->after('paragraph1_title');
            $table->string('paragraph3_title')->nullable()->after('paragraph2_title');
            
            // Add paragraph3 column
            $table->longText('paragraph3')->nullable()->after('paragraph3_title');
            
            // Rename excerpt to paragraph1
            $table->renameColumn('excerpt', 'paragraph1');
            
            // Rename content to paragraph2
            $table->renameColumn('content', 'paragraph2');
        });
    }

    public function down()
    {
        Schema::table('blogs', function (Blueprint $table) {
            // Reverse renames
            $table->renameColumn('paragraph1', 'excerpt');
            $table->renameColumn('paragraph2', 'content');
            
            // Remove added columns
            $table->dropColumn(['paragraph1_title', 'paragraph2_title', 'paragraph3_title', 'paragraph3']);
        });
    }
};