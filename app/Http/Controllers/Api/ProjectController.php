<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index(): JsonResponse
    {
        $projects = auth()->user()->projects()->latest()->get();

        return response()->json($projects);
    }

    public function store(StoreProjectRequest $request): JsonResponse
    {
        $data = $request->safe()->except('video_file');

        if ($request->hasFile('video_file')) {
            $data['video_path'] = $request->file('video_file')->store('videos', 'public');
            $data['video_url'] = null;
        }

        $project = auth()->user()->projects()->create($data);

        return response()->json($project, 201);
    }

    public function show(Project $project): JsonResponse
    {
        $this->authorizeProject($project);

        return response()->json($project->load('pausePoints.faqs'));
    }

    public function update(UpdateProjectRequest $request, Project $project): JsonResponse
    {
        $this->authorizeProject($project);

        $data = $request->safe()->except('video_file');

        if ($request->hasFile('video_file')) {
            if ($project->video_path) {
                Storage::disk('public')->delete($project->video_path);
            }
            $data['video_path'] = $request->file('video_file')->store('videos', 'public');
            $data['video_url'] = null;
        }

        $project->update($data);

        return response()->json($project);
    }

    public function destroy(Project $project): JsonResponse
    {
        $this->authorizeProject($project);

        if ($project->video_path) {
            Storage::disk('public')->delete($project->video_path);
        }

        $project->delete();

        return response()->json(null, 204);
    }

    private function authorizeProject(Project $project): void
    {
        abort_if($project->user_id !== auth()->id(), 403);
    }
}
