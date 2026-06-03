<?php

namespace App\Filament\Resources\ProjectResource\Pages;

use App\Filament\Resources\ProjectResource;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class CreateProject extends CreateRecord
{
    protected static string $resource = ProjectResource::class;

    protected function handleRecordCreation(array $data): Model
    {
        if (!empty($data['video_path'])) {
            $data['video_url'] = null;
        } elseif (!empty($data['video_url'])) {
            $data['video_path'] = null;
        }

        $data['user_id'] = auth()->id();

        return static::getModel()::create($data);
    }
}
