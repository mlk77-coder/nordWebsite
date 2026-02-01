<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Blog extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'paragraph1',
        'paragraph1_title',
        'paragraph2',
        'paragraph2_title',
        'paragraph3',
        'paragraph3_title',
        'category',
        'author',
        'image_url',
        'image_position',
        'youtube_url',
        'status',
        'language',
        'published_at',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];

    /**
     * Scope for published blogs
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published')
                    ->where('published_at', '<=', now());
    }

    /**
     * Scope for drafts
     */
    public function scopeDraft($query)
    {
        return $query->where('status', 'draft');
    }

    /**
     * Scope for specific language
     */
    public function scopeLanguage($query, $language)
    {
        return $query->where('language', $language);
    }

    /**
     * Check if blog is published
     */
    public function getIsPublishedAttribute()
    {
        return $this->status === 'published' && $this->published_at <= now();
    }

    /**
     * Get the short excerpt (first 150 characters)
     */
    public function getShortExcerptAttribute()
    {
        return str_limit($this->paragraph1, 150);
    }

    /**
     * Get paragraph1 with fallback
     */
    public function getParagraph1Attribute($value)
    {
        // This allows you to format/process the paragraph if needed
        return $value;
    }
    
    /**
     * Get paragraph2 with fallback
     */
    public function getParagraph2Attribute($value)
    {
        return $value;
    }
    
    /**
     * Get paragraph3 with fallback
     */
    public function getParagraph3Attribute($value)
    {
        return $value;
    }

    /**
     * Get available image positions
     */
    public static function getImagePositions(): array
    {
        return [
            'before_all_paragraphs' => 'Before All Paragraphs',
            'after_paragraph_1' => 'After Paragraph 1',
            'after_paragraph_2' => 'After Paragraph 2',
            'after_paragraph_3' => 'After Paragraph 3',
        ];
    }

    /**
     * Get translated image position label
     */
    public function getImagePositionLabelAttribute(): string
    {
        $positions = self::getImagePositions();
        return $positions[$this->image_position] ?? $this->image_position;
    }

    
}