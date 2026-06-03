<?php

namespace App\Filament\Resources\ProjectResource\Pages;

use App\Filament\Resources\ProjectResource;
use Filament\Actions\Action;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class EditProject extends EditRecord
{
    protected static string $resource = ProjectResource::class;

    protected function getHeaderActions(): array
    {
        $snippet = '<script src="' . config('app.url') . '/bot.js"' . "\n" .
            '        data-project-id="' . $this->record->id . '"' . "\n" .
            '        data-api-url="' . config('app.url') . '"></script>';

        return [
            Action::make('embed_snippet')
                ->label('Embed Snippet')
                ->icon('heroicon-o-code-bracket')
                ->color('gray')
                ->modalHeading('Embed Snippet')
                ->modalDescription('Paste this tag wherever you want the interactive video to appear.')
                ->modalContent(view('filament.modals.embed-snippet', ['snippet' => $snippet]))
                ->modalSubmitAction(false)
                ->modalCancelActionLabel('Close'),
        ];
    }

    public function getRelationManagers(): array
    {
        return ProjectResource::getRelationManagers();
    }

    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        if (!empty($data['video_path']) && $data['video_path'] !== $record->video_path) {
            if ($record->video_path) {
                Storage::disk('public')->delete($record->video_path);
            }
            $data['video_url'] = null;
        } elseif (!empty($data['video_url'])) {
            if ($record->video_path) {
                Storage::disk('public')->delete($record->video_path);
            }
            $data['video_path'] = null;
        }

        $record->update($data);

        return $record;
    }
}
