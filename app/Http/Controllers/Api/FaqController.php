<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreFaqRequest;
use App\Http\Requests\UpdateFaqRequest;
use App\Models\Faq;
use App\Models\PausePoint;
use Illuminate\Http\JsonResponse;

class FaqController extends Controller
{
    public function store(StoreFaqRequest $request, PausePoint $pausePoint): JsonResponse
    {
        abort_if($pausePoint->project->user_id !== auth()->id(), 403);

        $faq = $pausePoint->faqs()->create($request->validated());

        return response()->json($faq, 201);
    }

    public function update(UpdateFaqRequest $request, Faq $faq): JsonResponse
    {
        abort_if($faq->pausePoint->project->user_id !== auth()->id(), 403);

        $faq->update($request->validated());

        return response()->json($faq);
    }

    public function destroy(Faq $faq): JsonResponse
    {
        abort_if($faq->pausePoint->project->user_id !== auth()->id(), 403);

        $faq->delete();

        return response()->json(null, 204);
    }
}
