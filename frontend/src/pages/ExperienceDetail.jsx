/**
 * ============================================================
 * ExperienceDetail — Immersive experience page
 *
 * Layout:
 *   1. Full-width hero image with gradient overlay
 *   2. Emotion tags prominently displayed
 *   3. Key info bar (difficulty, budget, duration, season)
 *   4. Markdown description (rendered as styled HTML blocks)
 *   5. Image gallery
 *   6. Related experiences (same category or emotion)
 *
 * 🧠 SUPER POWERS — Detail Page Psychology:
 *
 * The detail page follows a "funnel of depth" pattern:
 *   Image (instant emotional hit) → Emotion tags (frame the feeling)
 *   → Quick facts (practical, scannable) → Full description (immersion)
 *   → Gallery (visual proof) → Related (keep exploring)
 *
 * This respects the Gen Z content consumption pattern: scan first,
 * dive deeper when emotionally hooked. The emotion tags appear
 * LARGE at the top — they are the headline, not the location.
 * ============================================================
 */
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Heart, Share2, Calendar, Wallet, BarChart3 } from 'lucide-react';
import { useState, useMemo } from 'react';
import EmotionPill from '../components/EmotionPill';
import ExperienceCard from '../components/ExperienceCard';
import {
  experiences,
  getEmotionTags,
  categoryLabels,
  difficultyLabels,
  budgetLabels,
} from '../data/mockData';

export default function ExperienceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  // Find experience by slug
  const experience = useMemo(
    () => experiences.find(e => e.slug === slug),
    [slug]
  );

  // Initialize likes from experience data
  useState(() => {
    if (experience) setLikesCount(experience.likes);
  }, [experience]);

  if (!experience) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl">🗺️</span>
        <h1 className="mt-4 text-2xl font-bold text-gray-600">体验不存在</h1>
        <p className="mt-2 text-gray-400">这个不可思议的体验可能还在路上...</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                     bg-gray-800 text-white font-semibold text-sm
                     hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft size={16} /> 返回发现
        </Link>
      </div>
    );
  }

  const emotionTagObjects = getEmotionTags(experience.emotion_tags);
  const categoryInfo = categoryLabels[experience.category];
  const difficultyInfo = difficultyLabels[experience.difficulty_level];
  const budgetInfo = budgetLabels[experience.budget_level];

  // Related experiences: same category, excluding current
  const relatedExperiences = experiences
    .filter(e => e.id !== experience.id && e.category === experience.category)
    .slice(0, 3);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(c => isLiked ? c - 1 : c + 1);
  };

  // Simple markdown→HTML renderer (headings, bold, lists, paragraphs)
  const renderMarkdown = (md) => {
    if (!md) return null;
    return md
      .split('\n\n')
      .map((block, i) => {
        if (block.startsWith('## ')) {
          return (
            <h2 key={i} className="font-display font-bold text-xl text-[#1a1a2e] mt-8 mb-3">
              {block.replace('## ', '')}
            </h2>
          );
        }
        if (block.startsWith('- **')) {
          const items = block.split('\n').filter(line => line.startsWith('- '));
          return (
            <ul key={i} className="space-y-1.5 my-3">
              {items.map((item, j) => (
                <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                  <span className="text-emotion-awe mt-0.5">•</span>
                  <span dangerouslySetInnerHTML={{
                    __html: item
                      .replace(/^- /, '')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>'),
                  }} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="text-gray-600 leading-relaxed mb-4" dangerouslySetInnerHTML={{
            __html: block.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>'),
          }} />
        );
      });
  };

  return (
    <div className="animate-fade-up">
      {/* ─── Hero Image ─── */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={experience.image_url}
          alt={experience.title}
          className="w-full h-full object-cover"
        />
        {/* Cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 w-10 h-10 rounded-full
                     bg-white/20 backdrop-blur-md flex items-center justify-center
                     hover:bg-white/30 transition-all"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-3">
            {emotionTagObjects.map(tag => (
              <EmotionPill key={tag.id} emotion={tag} size="md" />
            ))}
          </div>

          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-2 leading-tight">
            {experience.title}
          </h1>

          <div className="flex items-center gap-3 text-white/70 text-sm">
            <MapPin size={14} />
            <span>{experience.location} · {experience.country}</span>
            <span className="text-white/30">|</span>
            <span>{categoryInfo?.icon} {categoryInfo?.cn}</span>
          </div>
        </div>
      </div>

      {/* ─── Content ─── */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Short description — large, emotional */}
            <blockquote className="text-xl text-gray-700 font-display font-medium leading-relaxed mb-8 border-l-4 border-emotion-awe pl-4 italic">
              "{experience.short_description}"
            </blockquote>

            {/* Full description (rendered markdown) */}
            <div className="text-base">
              {renderMarkdown(experience.full_description)}
            </div>

            {/* ─── Image Gallery ─── */}
            {experience.image_gallery && experience.image_gallery.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display font-bold text-xl text-[#1a1a2e] mb-4">图集</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {experience.image_gallery.map((url, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden aspect-square
                                           hover:scale-[1.02] transition-transform duration-300">
                      <img
                        src={url}
                        alt={`${experience.title} - ${i + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Sidebar ─── */}
          <aside className="space-y-6">
            {/* Quick facts card */}
            <div className="glass-card p-5 space-y-4 sticky top-24">
              <h3 className="font-display font-bold text-lg text-[#1a1a2e]">快速信息</h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <BarChart3 size={16} className="text-gray-400" />
                  <span className="text-gray-500">难度</span>
                  <span className={`ml-auto px-2.5 py-0.5 rounded-full text-xs font-semibold ${difficultyInfo?.color}`}>
                    {difficultyInfo?.cn}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Wallet size={16} className="text-gray-400" />
                  <span className="text-gray-500">预算</span>
                  <span className="ml-auto text-xs font-semibold text-gray-600">
                    {budgetInfo?.cn} <span className="text-gray-400 font-normal">{budgetInfo?.range}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Clock size={16} className="text-gray-400" />
                  <span className="text-gray-500">建议天数</span>
                  <span className="ml-auto text-xs font-semibold text-gray-600">
                    {experience.duration_days} 天
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-gray-500">最佳季节</span>
                  <span className="ml-auto text-xs font-semibold text-gray-600 capitalize">
                    {experience.best_season === 'all' ? '全年皆宜' :
                     experience.best_season === 'spring' ? '🌱 春季' :
                     experience.best_season === 'summer' ? '☀️ 夏季' :
                     experience.best_season === 'autumn' ? '🍂 秋季' :
                     experience.best_season === 'winter' ? '❄️ 冬季' :
                     experience.best_season}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-3 border-t border-gray-100">
                <button
                  onClick={handleLike}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full
                             font-semibold text-sm transition-all duration-200
                             hover:scale-105"
                  style={{
                    backgroundColor: isLiked ? '#F43F5E15' : '#f3f4f6',
                    color: isLiked ? '#F43F5E' : '#6b7280',
                  }}
                >
                  <Heart
                    size={18}
                    className={isLiked ? 'fill-current animate-heart-beat' : ''}
                  />
                  <span>{likesCount.toLocaleString()}</span>
                </button>

                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full
                                   bg-gray-100 text-gray-500 font-semibold text-sm
                                   hover:bg-gray-200 transition-all">
                  <Share2 size={16} />
                  分享
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* ─── Related Experiences ─── */}
        {relatedExperiences.length > 0 && (
          <section className="mt-16 pt-10 border-t border-gray-100">
            <h2 className="font-display font-bold text-2xl text-[#1a1a2e] mb-6">
              同类型体验
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedExperiences.map(exp => (
                <ExperienceCard
                  key={exp.id}
                  experience={exp}
                  onClick={() => navigate(`/experience/${exp.slug}`)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Back to home */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                       bg-white/80 backdrop-blur border border-gray-200
                       text-sm font-semibold text-gray-500
                       hover:bg-white hover:text-gray-700 hover:border-gray-300
                       transition-all"
          >
            <ArrowLeft size={16} />
            继续发现更多不可思议
          </Link>
        </div>
      </div>
    </div>
  );
}
