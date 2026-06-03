<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePausePointRequest;
use App\Http\Requests\UpdatePausePointRequest;
use App\Models\PausePoint;
use App\Models\Project;
use Illuminate\Http\JsonResponse;

class PausePointController extends Controller
{
    public function store(StorePausePointRequest $request, Project $project): JsonResponse
    {
        abort_if($project->user_id !== auth()->id(), 403);

        $pausePoint = $project->pausePoints()->create($request->validated());

        return response()->json($pausePoint, 201);
    }

    public function update(UpdatePausePointRequest $request, PausePoint $pausePoint): JsonResponse
    {
        abort_if($pausePoint->project->user_id !== auth()->id(), 403);

        $pausePoint->update($request->validated());

        return response()->json($pausePoint);
    }

    public function destroy(PausePoint $pausePoint): JsonResponse
    {
        abort_if($pausePoint->project->user_id !== auth()->id(), 403);

        $pausePoint->delete();

        return response()->json(null, 204);
    }
}
