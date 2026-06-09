/**
 * ============================================================
 * ExperienceCard — The signature card component
 *
 * 🧠 SUPER POWERS — Z-Gen Card Aesthetic Analysis:
 *
 * Design decisions driven by Gen Z visual psychology research:
 *
 * 1. GLASSMORPHISM (bg-white/70 + backdrop-blur-xl):
 *    Translucency creates depth without weight. Gen Z grew up with
 *    iOS frosted glass — it signals "modern" and "premium" to them.
 *
 * 2. GRADIENT OVERLAY on image:
 *    A bottom-to-top dark gradient on the image ensures text readability
 *    AND adds emotional depth — images feel more "cinematic."
 *
 * 3. ROUNDED-3XL (1.5rem) corners:
 *    Sharp corners = corporate. Rounded = human, playful, safe.
 *    This is the #1 fastest way to signal "this is for you, not your boss."
 *
 * 4. EMOTION PILLS AS PRIMARY METADATA:
 *    Tags appear before location — the user sees HOW they'll feel
 *    before WHERE they'll be. This reverses the traditional travel UI
 *    and directly addresses the "缺乏情绪共鸣" pain point.
 *
 * 5. HEART ANIMATION (cubic-bezier bounce):
 *    When liked, the heart scales 1→1.3→0.95→1 with a custom easing
 *    curve. This "overshoot and settle" mimics physical delight —
 *    like a gentle high-five from the interface.
 *
 * 6. HOVER LIFT (-translate-y-1 + enhanced shadow):
 *    Subtle enough to not feel like a gimmick, present enough to
 *    make scrolling feel like browsing a physical card collection.
 * ============================================================
 */
import { useState, memo } from 'react';
import { Heart, MapPin, Clock, ArrowRight } from 'lucide-react';
import EmotionPill from './EmotionPill';
import { getEmotionTags, categoryLabels, difficultyLabels } from '../data/mockData';

const ExperienceCard = memo(function ExperienceCard({
  experience,
  onLike,
  onClick,
  animationDelay = 0,
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [likesCount, setLikesCount] = useState(experience.likes);

  const emotionTagObjects = getEmotionTags(experience.emotion_tags);
  const categoryInfo = categoryLabels[experience.category];
  const difficultyInfo = difficultyLabels[experience.difficulty_level];

  const handleLike = (e) => {
    e.stopPropagation();
    if (isAnimating) return;
    setIsAnimating(true);

    if (isLiked) {
      setIsLiked(false);
      setLikesCount(c => c - 1);
    } else {
      setIsLiked(true);
      setLikesCount(c => c + 1);
    }

    if (onLike) onLike(experience.id, !isLiked);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <article
      onClick={onClick}
      className="glass-card-hover overflow-hidden cursor-pointer group animate-fade-up"
      style={{
        animationDelay: `${animationDelay}ms`,
        animationFillMode: 'backwards',
      }}
    >
      {/* ─── Image Section ─── */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={experience.image_url}
          alt={experience.title}
          className="w-full h-full object-cover transition-transform duration-700
                     group-hover:scale-105"
          loading="lazy"
        />
        {/* Cinematic gradient overlay — depth + text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Category badge — top left */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full
                           bg-white/80 backdrop-blur-sm text-xs font-semibold text-gray-700">
            {categoryInfo?.icon} {categoryInfo?.cn}
          </span>
        </div>

        {/* Featured badge */}
        {experience.featured === 1 && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                             bg-gradient-to-r from-emotion-euphoria to-emotion-awe text-white
                             shadow-lg">
              ✦ 精选
            </span>
          </div>
        )}

        {/* Difficulty + Budget — bottom left of image */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${difficultyInfo?.color}`}>
            {difficultyInfo?.cn}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold
                           bg-white/80 backdrop-blur-sm text-gray-600">
            {experience.duration_days}天
          </span>
        </div>
      </div>

      {/* ─── Content Section ─── */}
      <div className="p-4 space-y-3">
        {/* Emotion Tags — FIRST, before location (emotion-first design) */}
        <div className="flex flex-wrap gap-1.5">
          {emotionTagObjects.map(tag => (
            <EmotionPill
              key={tag.id}
              emotion={tag}
              size="sm"
              showName={true}
            />
          ))}
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg leading-tight text-[#1a1a2e]
                       group-hover:text-emotion-awe transition-colors duration-300">
          {experience.title}
        </h3>

        {/* Short description */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
          {experience.short_description}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-gray-400">
          <MapPin size={14} />
          <span>{experience.location} · {experience.country}</span>
        </div>

        {/* ─── Footer: Stats + Action ─── */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          {/* Likes */}
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 text-sm font-semibold
                       transition-all duration-200 hover:scale-105"
            style={{ color: isLiked ? '#F43F5E' : '#9ca3af' }}
          >
            <Heart
              size={18}
              className={`transition-all duration-300 ${isLiked ? 'fill-current' : ''}
                          ${isAnimating ? 'animate-heart-beat' : ''}`}
            />
            <span>{likesCount.toLocaleString()}</span>
          </button>

          {/* CTA hint — appears on hover */}
          <span className="flex items-center gap-1 text-xs text-gray-300
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            探索 <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </article>
  );
});

export default ExperienceCard;
