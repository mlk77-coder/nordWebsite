<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DownloadableResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Http\JsonResponse;

class DownloadableResourceController extends Controller
{
    public function index()
    {
        try {
            $resources = DownloadableResource::orderBy('created_at', 'desc')->get();
            
            return response()->json([
                'success' => true,
                'data' => $resources
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load resources',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function store(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'type' => 'required|string|max:255',
                'file' => 'required|file|mimes:pdf|max:10240' // 10MB max
            ]);

            // Handle file upload
            if ($request->hasFile('file')) {
                $file = $request->file('file');
                $fileName = Str::random(40) . '.' . $file->getClientOriginalExtension();
                $filePath = $file->storeAs('resource-files', $fileName, 'public');
                
                // Generate the public URL using the route we created
                $fileUrl = url("/api/storage/resource-files/{$fileName}");
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'PDF file is required'
                ], 422);
            }

            $resource = DownloadableResource::create([
                'name' => $request->name,
                'description' => $request->description,
                'type' => $request->type,
                'file_url' => $fileUrl,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Resource created successfully',
                'data' => $resource
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create resource',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'type' => 'required|string|max:255',
                'file' => 'nullable|file|mimes:pdf|max:10240'
            ]);
    
            $resource = DownloadableResource::findOrFail($id);
    
            $updateData = [
                'name' => $request->name,
                'description' => $request->description,
                'type' => $request->type,
            ];
    
            // Handle file upload if new file is provided
            if ($request->hasFile('file')) {
                // Delete old file if exists
                if ($resource->file_url) {
                    $oldFileName = basename($resource->file_url);
                    Storage::disk('public')->delete('resource-files/' . $oldFileName);
                }
    
                $file = $request->file('file');
                $fileName = Str::random(40) . '.' . $file->getClientOriginalExtension();
                $filePath = $file->storeAs('resource-files', $fileName, 'public');
                
                // FIX: Use Storage facade to generate URL
                $updateData['file_url'] = Storage::disk('public')->url('resource-files/' . $fileName);
            }
    
            $resource->update($updateData);
    
            return response()->json([
                'success' => true,
                'message' => 'Resource updated successfully',
                'data' => $resource
            ]);
    
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update resource',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    public function destroy($id)
    {
        try {
            $resource = DownloadableResource::findOrFail($id);
    
            // Delete associated file
            if ($resource->file_url) {
                // FIX: Extract filename properly
                $oldFileName = basename($resource->file_url);
                Storage::disk('public')->delete('resource-files/' . $oldFileName);
            }
    
            $resource->delete();
    
            return response()->json([
                'success' => true,
                'message' => 'Resource deleted successfully'
            ]);
    
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete resource',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    
}