<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'project_id' => ['required', 'integer', 'exists:projects,id'],
            'type' => ['required', 'in:view,pause_reached,faq_tap,answer_complete,video_complete'],
            'session_id' => ['required', 'uuid'],
            'faq_id' => ['nullable', 'integer', 'exists:faqs,id'],
        ];
    }
}
