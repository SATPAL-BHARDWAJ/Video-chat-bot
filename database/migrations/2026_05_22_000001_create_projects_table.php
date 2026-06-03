<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->string('video_path')->nullable();
            $table->string('video_url')->nullable();
            $table->string('accent_color', 7)->default('#3B82F6');
            $table->enum('post_answer_behavior', ['continue', 'return_to_pause'])->default('return_to_pause');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
