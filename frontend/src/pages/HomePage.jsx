/**
 * ============================================================
 * HomePage — Emotion-first discovery experience
 *
 * Layout:
 *   1. Hero section with gradient text + subtitle
 *   2. FilterBar — horizontally scrollable emotion pills
 *   3. Responsive grid of ExperienceCards (1/2/3 columns)
 *
 * 🧠 SUPER POWERS — Grid Animation Psychology:
 *   Cards use staggered fadeUp animations (delay-100 through delay-500).
 *   This creates a "cascade reveal" as the user scrolls — each card
 *   appears ~100ms after the previous one, mimicking how physical
 *   cards would be dealt onto a table. The staggered reveal triggers
 *   dopamine micro-doses: each new appearance is a tiny reward.
 * ============================================================
 */
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Shuffle } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import ExperienceCard from '../components/ExperienceCard';
import { experiences, emotionTags } from '../data/mockData';

// Order emotion tags by intensity (high→low) for the filter bar
const sortedEmotionTags = [...emotionTags].sort((a, b) => b.intensity - a.intensity);

export default function HomePage() {
  const navigate = useNavigate();
  const [activeEmotion, setActiveEmotion] = useState(null);
  const [likedIds, setLikedIds] = useState(new Set());

  // Filter experiences by selected emotion
  const filteredExperiences = useMemo(() => {
    if (!activeEmotion) return experiences;
    return experiences.filter(exp =>
      exp.emotion_tags.includes(activeEmotion)
    );
  }, [activeEmotion]);

  const handleLike = (id, isLiked) => {
    setLikedIds(prev => {
      const next = new Set(prev);
      isLiked ? next.add(id) : next.delete(id);
      return next;
    });
  };

  // Random experience — "情绪盲盒"
  const handleRandomDiscover = () => {
    const randomExp = experiences[Math.floor(Math.random() * experiences.length)];
    navigate(`/experience/${randomExp.slug}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* ─── Hero Section ─── */}
      <section className="text-center mb-10">
        <h1 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-4">
          <span className="gradient-text bg-gradient-to-r from-emotion-awe via-emotion-euphoria to-emotion-wonder">
            今天，什么心情？
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
          不再按目的地浏览。<br className="md:hidden" />
          选择一种情绪，发现一份<span className="font-semibold text-gray-600">不可思议</span>的旅行体验。
        </p>

        {/* Random discover button */}
        <button
          onClick={handleRandomDiscover}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5
                     bg-white/80 backdrop-blur border border-gray-200
                     rounded-full text-sm font-semibold text-gray-600
                     hover:bg-white hover:border-gray-300 hover:scale-105
                     transition-all duration-200 shadow-sm"
        >
          <Shuffle size={16} />
          情绪盲盒 · 随机发现
        </button>
      </section>

      {/* ─── Filter Bar ─── */}
      <section className="mb-8">
        <FilterBar
          emotionTags={sortedEmotionTags}
          activeEmotion={activeEmotion}
          onSelectEmotion={setActiveEmotion}
          totalCount={filteredExperiences.length}
        />
      </section>

      {/* ─── Active emotion indicator ─── */}
      {activeEmotion && (
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-400 animate-fade-up">
          <Sparkles size={14} />
          正在浏览：
          <span className="font-semibold text-gray-600">
            {emotionTags.find(t => t.id === activeEmotion)?.emoji}
            {' '}
            {emotionTags.find(t => t.id === activeEmotion)?.display_name_cn}
          </span>
          相关的体验
          <span className="text-gray-300">({filteredExperiences.length})</span>
        </div>
      )}

      {/* ─── Experience Grid ─── */}
      <section>
        {filteredExperiences.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl">🔍</span>
            <p className="mt-4 text-gray-400">该心情下暂无体验，试试其他情绪吧</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                onLike={handleLike}
                onClick={() => navigate(`/experience/${exp.slug}`)}
                animationDelay={Math.min(index * 80, 500)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ─── Bottom: Collections teaser ─── */}
      <section className="mt-16 pt-10 border-t border-gray-100">
        <div className="text-center mb-6">
          <h2 className="font-display font-bold text-2xl text-[#1a1a2e]">
            精选合集
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            按情绪主题策划的旅行灵感
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { emoji: '🤯', label: '起鸡皮疙瘩', color: '#7C3AED' },
            { emoji: '🧘', label: '治愈系', color: '#06B6D4' },
            { emoji: '🌈', label: '色彩爆炸', color: '#EC4899' },
            { emoji: '🏔️', label: '一个人出发', color: '#3B82F6' },
          ].map((item) => (
            <button
              key={item.label}
              className="glass-card-hover p-4 text-center cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center text-lg"
                style={{ backgroundColor: `${item.color}15` }}
              >
                {item.emoji}
              </div>
              <span className="text-sm font-semibold text-gray-600">{item.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
