<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectResource\Pages;
use App\Filament\Resources\ProjectResource\RelationManagers;
use App\Models\Project;
use Filament\Actions\Action;
use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\ColorPicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class ProjectResource extends Resource
{
    protected static ?string $model = Project::class;
    protected static ?string $navigationLabel = 'Projects';

    public static function getNavigationIcon(): string|\BackedEnum|null
    {
        return 'heroicon-o-film';
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->where('user_id', auth()->id());
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Project Details')->schema([
                TextInput::make('title')
                    ->required()
                    ->maxLength(255)
                    ->columnSpanFull(),

                ColorPicker::make('accent_color')
                    ->label('Accent Colour')
                    ->default('#3B82F6')
                    ->required(),

                Select::make('post_answer_behavior')
                    ->label('After Answer')
                    ->options([
                        'return_to_pause' => 'Return to pause menu',
                        'continue'        => 'Continue playing',
                    ])
                    ->default('return_to_pause')
                    ->required(),

                Select::make('display_mode')
                    ->label('Display Mode')
                    ->options([
                        'inline'  => 'Inline (embedded in page)',
                        'chatbot' => 'Chat bubble (bottom-right corner)',
                    ])
                    ->default('inline')
                    ->required()
                    ->helperText('Chat bubble: renders a round launcher button fixed to the bottom-right of the page.'),
            ])->columns(2),

            Section::make('Video Source')
                ->description('Upload a video file, or paste an external URL. If both are provided, the uploaded file takes priority.')
                ->schema([
                    TextInput::make('video_duration_seconds')
                        ->label('Video Duration (seconds)')
                        ->integer()
                        ->minValue(1)
                        ->nullable()
                        ->placeholder('e.g. 125 for a 2:05 video')
                        ->helperText('Used to validate pause and answer timestamps. Enter total length in seconds.')
                        ->columnSpanFull(),

                    FileUpload::make('video_path')
                        ->label('Upload Video')
                        ->disk('public')
                        ->directory('videos')
                        ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/ogg'])
                        ->maxSize(512000)
                        ->nullable()
                        ->columnSpanFull(),

                    TextInput::make('video_url')
                        ->label('External Video URL')
                        ->url()
                        ->nullable()
                        ->placeholder('https://example.com/video.mp4')
                        ->helperText('Leave blank if uploading a file above.')
                        ->columnSpanFull(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable()
                    ->sortable(),

                TextColumn::make('pause_points_count')
                    ->counts('pausePoints')
                    ->label('Pause Points'),

                TextColumn::make('post_answer_behavior')
                    ->label('After Answer')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'continue'        => 'success',
                        'return_to_pause' => 'warning',
                        default           => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'continue'        => 'Continue',
                        'return_to_pause' => 'Return to pause',
                        default           => $state,
                    }),

                TextColumn::make('display_mode')
                    ->label('Mode')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'chatbot' => 'info',
                        default   => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'chatbot' => 'Chat bubble',
                        default   => 'Inline',
                    }),

                TextColumn::make('created_at')
                    ->since()
                    ->sortable(),
            ])
            ->actions([
                EditAction::make(),
                Action::make('analytics')
                    ->label('Analytics')
                    ->icon('heroicon-o-chart-bar')
                    ->url(fn (Project $record): string => static::getUrl('analytics', ['record' => $record])),
                DeleteAction::make(),
            ])
            ->headerActions([
                CreateAction::make(),
            ]);
    }

    public static function getRelationManagers(): array
    {
        return [
            RelationManagers\PausePointsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index'     => Pages\ListProjects::route('/'),
            'create'    => Pages\CreateProject::route('/create'),
            'edit'      => Pages\EditProject::route('/{record}/edit'),
            'analytics' => Pages\AnalyticsProject::route('/{record}/analytics'),
        ];
    }
}
