<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'video_path',
        'video_url',
        'accent_color',
        'post_answer_behavior',
        'display_mode',
        'video_duration_seconds',
    ];

    protected $casts = [
        'video_duration_seconds' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pausePoints(): HasMany
    {
        return $this->hasMany(PausePoint::class)->orderBy('timestamp_seconds');
    }

    public function events(): HasMany
    {
        return $this->hasMany(Event::class);
    }

    /** Returns a publicly accessible URL for the video, whether stored or external. */
    public function getVideoSourceUrl(): ?string
    {
        if ($this->video_path) {
            return Storage::disk('public')->url($this->video_path);
        }

        return $this->video_url ?: null;
    }
}
