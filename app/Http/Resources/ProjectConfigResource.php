<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectConfigResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'video_url'           => $this->getVideoSourceUrl(),
            'accent_color'        => $this->accent_color,
            'post_answer_behavior'=> $this->post_answer_behavior,
            'display_mode'        => $this->display_mode ?? 'inline',
            'title'               => $this->title,
            'pause_points' => $this->pausePoints->map(fn ($pp) => [
                'id' => $pp->id,
                'timestamp_seconds' => $pp->timestamp_seconds,
                'faqs' => $pp->faqs->map(fn ($faq) => [
                    'id'                           => $faq->id,
                    'question'                     => $faq->question_text,
                    'answer_timestamp_seconds'     => $faq->answer_timestamp_seconds,
                    'answer_end_timestamp_seconds' => $faq->answer_end_timestamp_seconds,
                ]),
            ]),
        ];
    }
}
