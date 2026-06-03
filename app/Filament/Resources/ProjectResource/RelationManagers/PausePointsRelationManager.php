<?php

namespace App\Filament\Resources\ProjectResource\RelationManagers;

use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TextInput;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class PausePointsRelationManager extends RelationManager
{
    protected static string $relationship = 'pausePoints';
    protected static ?string $title = 'Pause Points';

    public function form(Schema $schema): Schema
    {
        $duration       = $this->ownerRecord->video_duration_seconds;
        $durationHint   = $duration
            ? sprintf('Video is %d:%02d (%d s). Enter seconds within this range.',
                intdiv($duration, 60), $duration % 60, $duration)
            : 'Set "Video Duration" on the project to enable range validation.';
        $maxVal = $duration ?? 99999;

        return $schema->components([
            TextInput::make('timestamp_seconds')
                ->label('Pause at (seconds)')
                ->helperText($durationHint)
                ->integer()
                ->minValue(0)
                ->maxValue($maxVal)
                ->required(),

            TextInput::make('sort_order')
                ->label('Sort Order')
                ->integer()
                ->default(0)
                ->minValue(0),

            Repeater::make('faqs')
                ->relationship('faqs')
                ->label('FAQs at this pause point')
                ->columnSpanFull()
                ->schema([
                    TextInput::make('question_text')
                        ->label('Question')
                        ->required()
                        ->maxLength(500)
                        ->columnSpanFull(),

                    TextInput::make('answer_timestamp_seconds')
                        ->label('Answer starts at (seconds)')
                        ->helperText($durationHint)
                        ->integer()
                        ->minValue(0)
                        ->maxValue($maxVal)
                        ->required(),

                    TextInput::make('answer_end_timestamp_seconds')
                        ->label('Answer ends at (seconds)')
                        ->helperText('Must be after the answer start. ' . $durationHint)
                        ->integer()
                        ->minValue(1)
                        ->maxValue($maxVal)
                        ->nullable(),

                    TextInput::make('sort_order')
                        ->label('Sort Order')
                        ->integer()
                        ->default(0)
                        ->minValue(0),
                ])
                ->columns(2)
                ->addActionLabel('Add FAQ')
                ->defaultItems(0)
                ->reorderable()
                ->orderColumn('sort_order'),
        ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('timestamp_seconds')
            ->columns([
                TextColumn::make('timestamp_seconds')
                    ->label('Timestamp')
                    ->formatStateUsing(fn (int $state): string => sprintf('%d:%02d', intdiv($state, 60), $state % 60))
                    ->sortable(),

                TextColumn::make('faqs_count')
                    ->counts('faqs')
                    ->label('FAQs'),
            ])
            ->headerActions([
                CreateAction::make(),
            ])
            ->actions([
                EditAction::make(),
                DeleteAction::make(),
            ]);
    }
}
