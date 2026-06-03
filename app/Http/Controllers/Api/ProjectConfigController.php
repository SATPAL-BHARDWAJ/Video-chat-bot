<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectConfigResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectConfigController extends Controller
{
    public function show(Request $request, Project $project): JsonResponse
    {
        $project->load(['pausePoints.faqs']);

        return (new ProjectConfigResource($project))
            ->response()
            ->header('Cache-Control', 'public, max-age=300');
    }
}
