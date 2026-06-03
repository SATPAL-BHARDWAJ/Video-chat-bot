<div class="space-y-3">
    <textarea
        id="embed-snippet-textarea"
        x-ref="snippet"
        readonly
        rows="4"
        class="w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200 focus:outline-none"
    >{{ $snippet }}</textarea>

    <button
        type="button"
        x-data="{ copied: false }"
        x-on:click="
            navigator.clipboard.writeText(document.getElementById('embed-snippet-textarea').value);
            copied = true;
            setTimeout(() => copied = false, 2000);
        "
        class="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-500 transition"
    >
        <span x-show="!copied">Copy to Clipboard</span>
        <span x-show="copied" x-cloak>✓ Copied!</span>
    </button>
</div>
