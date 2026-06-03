<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Faq extends Model
{
    use HasFactory;

    protected $fillable = [
        'pause_point_id',
        'question_text',
        'answer_timestamp_seconds',
        'answer_end_timestamp_seconds',
        'sort_order',
    ];

    protected $casts = [
        'answer_timestamp_seconds'     => 'integer',
        'answer_end_timestamp_seconds' => 'integer',
        'sort_order'                   => 'integer',
    ];

    public function pausePoint(): BelongsTo
    {
        return $this->belongsTo(PausePoint::class);
    }
}
