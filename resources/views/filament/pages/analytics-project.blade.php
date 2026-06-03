<x-filament-panels::page>

    {{-- Back link --}}
    <div class="mb-4">
        <a
            href="{{ \App\Filament\Resources\ProjectResource::getUrl('edit', ['record' => $this->project]) }}"
            class="inline-flex items-center gap-1 text-sm text-primary-600 hover:underline"
        >
            ← Back to {{ $this->project->title }}
        </a>
    </div>

    {{-- Period filter --}}
    <div class="mb-6 flex items-center gap-3">
        <label for="period-select" class="text-sm font-medium text-gray-700 dark:text-gray-300">
            Period
        </label>
        <select
            id="period-select"
            wire:model.live="period"
            class="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm shadow-sm
                   focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500
                   dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
        >
            <option value="all">All time</option>
            <option value="30d">Last 30 days</option>
            <option value="7d">Last 7 days</option>
        </select>
    </div>

    {{-- Stat cards --}}
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mb-8">
        @foreach ([
            ['label' => 'Total Views',       'value' => $this->totalViews],
            ['label' => 'Reached Pause',     'value' => $this->pauseReached],
            ['label' => 'FAQ Tap Rate',      'value' => $this->tapRate . '%'],
            ['label' => 'Completion Rate',   'value' => $this->completionRate . '%'],
            ['label' => 'Answer Watch Rate', 'value' => $this->answerWatchRate . '%'],
        ] as $stat)
        <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <p class="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {{ $stat['label'] }}
            </p>
            <p class="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                {{ $stat['value'] }}
            </p>
        </div>
        @endforeach
    </div>

    {{-- Per-pause-point engagement --}}
    <div class="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div class="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
            <h2 class="text-sm font-semibold text-gray-700 dark:text-gray-300">Engagement by Pause Point</h2>
            <p class="mt-0.5 text-xs text-gray-400">Sessions that tapped at least one FAQ, grouped by pause point</p>
        </div>

        @if ($this->pausePointStats->isEmpty())
            <p class="px-5 py-6 text-sm text-gray-400">No FAQ taps recorded yet.</p>
        @else
            <table class="w-full text-sm">
                <thead>
                    <tr class="border-b border-gray-100 dark:border-gray-700">
                        <th class="px-5 py-3 text-left font-medium text-gray-500">Pause Point</th>
                        <th class="px-5 py-3 text-right font-medium text-gray-500">Sessions w/ Tap</th>
                        <th class="px-5 py-3 text-right font-medium text-gray-500">Total Taps</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($this->pausePointStats as $row)
                    <tr class="border-b border-gray-50 last:border-0 dark:border-gray-700/50">
                        <td class="px-5 py-3 tabular-nums text-gray-800 dark:text-gray-200">
                            {{ sprintf('%d:%02d', intdiv($row->timestamp_seconds, 60), $row->timestamp_seconds % 60) }}
                        </td>
                        <td class="px-5 py-3 text-right font-semibold text-gray-900 dark:text-white">
                            {{ $row->faq_tap_sessions }}
                        </td>
                        <td class="px-5 py-3 text-right font-semibold text-gray-900 dark:text-white">
                            {{ $row->faq_tap_count }}
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        @endif
    </div>

    {{-- Per-FAQ taps --}}
    <div class="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div class="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
            <h2 class="text-sm font-semibold text-gray-700 dark:text-gray-300">Taps per Question</h2>
        </div>

        @if ($this->faqStats->isEmpty())
            <p class="px-5 py-6 text-sm text-gray-400">No FAQ taps recorded yet.</p>
        @else
            <table class="w-full text-sm">
                <thead>
                    <tr class="border-b border-gray-100 dark:border-gray-700">
                        <th class="px-5 py-3 text-left font-medium text-gray-500">Question</th>
                        <th class="px-5 py-3 text-right font-medium text-gray-500">Taps</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($this->faqStats as $row)
                    <tr class="border-b border-gray-50 last:border-0 dark:border-gray-700/50">
                        <td class="px-5 py-3 text-gray-800 dark:text-gray-200">
                            {{ $row->faq?->question_text ?? '(deleted FAQ)' }}
                        </td>
                        <td class="px-5 py-3 text-right font-semibold text-gray-900 dark:text-white">
                            {{ $row->tap_count }}
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        @endif
    </div>

</x-filament-panels::page>
