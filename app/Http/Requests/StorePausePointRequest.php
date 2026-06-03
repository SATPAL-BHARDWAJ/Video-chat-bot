<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePausePointRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'timestamp_seconds' => ['required', 'integer', 'min:0'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
