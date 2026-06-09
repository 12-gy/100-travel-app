/**
 * ============================================================
 * FilterBar — Emotion-based horizontal filter
 *
 * 🧠 SUPER POWERS — Filter Interaction Psychology:
 *
 * Design rationale for the horizontal scrollable pill bar:
 *
 * 1. HORIZONTAL SCROLL with hidden scrollbar:
 *    Matches how Gen Z navigates content (TikTok-style horizontal
 *    swiping). The scrollbar is hidden to maintain visual cleanliness,
 *    but momentum scrolling still works on touch devices.
 *
 * 2. "ALL" AS DEFAULT:
 *    The first pill is always "全部" (All) — this is a psychological
 *    safety net. Users can explore without commitment, reducing
 *    decision paralysis.
 *
 * 3. INTENSITY-BASED ORDERING:
 *    Pills are ordered by emotional intensity (high→low) rather than
 *    alphabetically. High-intensity emotions (🤯敬畏, ⚡战栗) appear
 *    first because they grab attention — low-intensity ones (🌿安然,
 *    🧘宁静) create a "cool-down" effect as you scroll right.
 *
 * 4. COLOR AS FUNCTIONAL, NOT DECORATIVE:
 *    Each pill's color is derived from the emotion's color_hex field.
 *    This creates a direct visual→emotional mapping. Users learn the
 *    color code over time (purple = awe, red = thrill).
 * ============================================================
 */
import { memo } from 'react';
import EmotionPill from './EmotionPill';

const FilterBar = memo(function FilterBar({
  emotionTags,
  activeEmotion,
  onSelectEmotion,
  totalCount,
}) {
  return (
    <div className="w-full">
      {/* Label row */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          按心情探索
        </h2>
        {totalCount !== undefined && (
          <span className="text-xs text-gray-300">
            {totalCount} 种体验
          </span>
        )}
      </div>

      {/* Scrollable pill bar */}
      <div className="relative">
        {/* Gradient fade indicators — right edge */}
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#FFFBF5] to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-2 overflow-x-auto pb-2 pr-10
                     scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* "All" pill — psychological safety net */}
          <button
            onClick={() => onSelectEmotion(null)}
            className={`
              snap-start flex-shrink-0 inline-flex items-center gap-1
              px-4 py-2 rounded-full text-sm font-semibold
              transition-all duration-200 select-none cursor-pointer
              ${activeEmotion === null
                ? 'bg-gray-800 text-white shadow-lg scale-105'
                : 'bg-white/60 text-gray-500 hover:bg-white hover:scale-105 border border-gray-200'
              }
            `}
          >
            🌍 全部
          </button>

          {/* Emotion pills — ordered by intensity (high→low) */}
          {emotionTags.map(tag => (
            <div key={tag.id} className="snap-start flex-shrink-0">
              <EmotionPill
                emotion={tag}
                isActive={activeEmotion === tag.id}
                onClick={() => onSelectEmotion(
                  activeEmotion === tag.id ? null : tag.id
                )}
                size="md"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default FilterBar;
