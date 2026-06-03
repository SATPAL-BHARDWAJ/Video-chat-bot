<?php

use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\FaqController;
use App\Http\Controllers\Api\PausePointController;
use App\Http\Controllers\Api\ProjectConfigController;
use App\Http\Controllers\Api\ProjectController;
use Illuminate\Support\Facades\Route;

// Public — widget-facing
Route::get('/projects/{project}/config', [ProjectConfigController::class, 'show']);
Route::post('/events', [EventController::class, 'store'])->middleware('throttle:120,1');

// Authenticated — dashboard-facing
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('projects', ProjectController::class);

    Route::post('projects/{project}/pause-points', [PausePointController::class, 'store']);
    Route::put('pause-points/{pausePoint}', [PausePointController::class, 'update']);
    Route::delete('pause-points/{pausePoint}', [PausePointController::class, 'destroy']);

    Route::post('pause-points/{pausePoint}/faqs', [FaqController::class, 'store']);
    Route::put('faqs/{faq}', [FaqController::class, 'update']);
    Route::delete('faqs/{faq}', [FaqController::class, 'destroy']);
});
