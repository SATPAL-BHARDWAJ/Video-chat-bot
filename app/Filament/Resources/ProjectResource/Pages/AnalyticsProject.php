<?php

namespace App\Filament\Resources\ProjectResource\Pages;

use App\Filament\Resources\ProjectResource;
use App\Models\Event;
use App\Models\Project;
use Filament\Resources\Pages\Page;
use Illuminate\Database\Eloquent\Builder;
use Livewire\Attributes\Url;

class AnalyticsProject extends Page
{
    protected static string $resource = ProjectResource::class;
    protected string $view = 'filament.pages.analytics-project';

    public Project $project;

    #[Url]
    public string $period = 'all';

    public int $totalViews      = 0;
    public int $pauseReached    = 0;
    public int $faqTapSessions  = 0;
    public int $completions     = 0;
    public int $tapRate         = 0;
    public int $completionRate  = 0;
    public int $answerWatchRate = 0;
    public $faqStats;
    public $pausePointStats;

    public function mount(int|string $record): void
    {
        $this->project = ProjectResource::getEloquentQuery()->findOrFail($record);
        $this->loadStats();
    }

    public function updatedPeriod(): void
    {
        $this->loadStats();
    }

    private function baseQuery(string $type): Builder
    {
        $q = Event::where('project_id', $this->project->id)
                  ->where('type', $type);

        if ($this->period !== 'all') {
            $days = $this->period === '7d' ? 7 : 30;
            $q->where('created_at', '>=', now()->subDays($days));
        }

        return $q;
    }

    private function loadStats(): void
    {
        $id = $this->project->id;

        $this->totalViews = $this->baseQuery('view')->count();

        $this->pauseReached = $this->baseQuery('pause_reached')
            ->distinct('session_id')->count('session_id');

        $this->faqTapSessions = $this->baseQuery('faq_tap')
            ->distinct('session_id')->count('session_id');

        $this->completions = $this->baseQuery('video_complete')
            ->distinct('session_id')->count('session_id');

        $this->tapRate = $this->pauseReached > 0
            ? (int) round($this->faqTapSessions / $this->pauseReached * 100)
            : 0;

        $this->completionRate = $this->totalViews > 0
            ? (int) round($this->completions / $this->totalViews * 100)
            : 0;

        $answerCompleteSessions = $this->baseQuery('answer_complete')
            ->distinct('session_id')->count('session_id');

        $this->answerWatchRate = $this->faqTapSessions > 0
            ? (int) round($answerCompleteSessions / $this->faqTapSessions * 100)
            : 0;

        // Per-FAQ taps
        $faqTapQuery = Event::where('project_id', $id)
            ->where('type', 'faq_tap')
            ->whereNotNull('faq_id');

        if ($this->period !== 'all') {
            $days = $this->period === '7d' ? 7 : 30;
            $faqTapQuery->where('created_at', '>=', now()->subDays($days));
        }

        $this->faqStats = $faqTapQuery
            ->selectRaw('faq_id, COUNT(*) as tap_count')
            ->groupBy('faq_id')
            ->with('faq:id,question_text')
            ->orderByDesc('tap_count')
            ->get();

        // Per-pause-point engagement: join events(faq_tap) → faqs → pause_points
        $ppQuery = Event::where('events.project_id', $id)
            ->where('events.type', 'faq_tap')
            ->whereNotNull('events.faq_id')
            ->join('faqs', 'faqs.id', '=', 'events.faq_id')
            ->join('pause_points', 'pause_points.id', '=', 'faqs.pause_point_id');

        if ($this->period !== 'all') {
            $days = $this->period === '7d' ? 7 : 30;
            $ppQuery->where('events.created_at', '>=', now()->subDays($days));
        }

        $this->pausePointStats = $ppQuery
            ->selectRaw('pause_points.id as pause_point_id,
                         pause_points.timestamp_seconds,
                         COUNT(DISTINCT events.session_id) as faq_tap_sessions,
                         COUNT(*) as faq_tap_count')
            ->groupBy('pause_points.id', 'pause_points.timestamp_seconds')
            ->orderBy('pause_points.timestamp_seconds')
            ->get();
    }

    public function getTitle(): string
    {
        return 'Analytics — ' . $this->project->title;
    }
}
