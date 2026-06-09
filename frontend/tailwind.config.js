/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ============================================================
      // 🧠 SUPER POWERS — Color Psychology for Z-Gen Emotion Design
      // ============================================================
      // Each emotion color was selected through color psychology analysis:
      //
      // ✨ WARM TONES (emotional intensity):
      //   - awe (#7C3AED): Deep purple — associated with mystery, cosmos, spirituality
      //   - thrill (#F43F5E): Vibrant rose-red — triggers adrenaline, urgency, passion
      //   - euphoria (#EC4899): Hot pink — Gen Z's "dopamine color", pure joy
      //   - excitement (#EF4444): Classic red — energy, heart-racing, action
      //
      // 🧘 COOL TONES (contemplative/calm):
      //   - serenity (#06B6D4): Cyan — clear skies, mental clarity, peace
      //   - tranquility (#10B981): Emerald green — nature, healing, balance
      //   - solitude (#3B82F6): Ocean blue — depth, introspection, vastness
      //
      // 🌅 TRANSITIONAL TONES (bittersweet):
      //   - nostalgia (#F97316): Warm amber — sunset memories, golden hour
      //   - melancholy (#6B7280): Slate gray — rainy day aesthetic, reflective
      //
      // 💫 LUMINOUS TONES (wonder/curiosity):
      //   - wonder (#F59E0B): Amber gold — discovery, treasure, magic
      //   - mystery (#6366F1): Indigo — the unknown, depth, intrigue
      //   - curiosity (#8B5CF6): Violet — creativity, exploration, questions
      //
      // Design principle: High saturation + soft presentation = Gen Z's
      // "soft-bold" aesthetic. Colors pop but never overwhelm — achieved
      // through rgba() usage with opacity layering in components.
      colors: {
        emotion: {
          // Intense emotions (高唤醒度)
          awe:         '#7C3AED',  // 敬畏 — 深紫: 宇宙神秘感
          thrill:      '#F43F5E',  // 战栗 — 玫红: 肾上腺素
          euphoria:    '#EC4899',  // 狂喜 — 亮粉: 多巴胺美学
          excitement:  '#EF4444',  // 兴奋 — 经典红: 心跳加速
          amazement:   '#D946EF',  // 震撼 — 品红: 视觉冲击

          // Positive emotions (正向好奇)
          wonder:      '#F59E0B',  // 惊奇 — 琥珀金: 发现宝藏
          curiosity:   '#8B5CF6',  // 好奇 — 紫罗兰: 探索欲
          warmth:      '#FBBF24',  // 温暖 — 暖黄: 烛光感
          gratitude:   '#14B8A6',  // 感恩 — 青绿: 心流状态

          // Contemplative emotions (沉思内敛)
          serenity:    '#06B6D4',  // 宁静 — 天蓝: 晴空心理
          nostalgia:   '#F97316',  // 怀旧 — 暖橙: 黄昏记忆
          melancholy:  '#6B7280',  // 惆怅 — 岩灰: 雨日美学
          tranquility: '#10B981',  // 安然 — 翡翠绿: 自然治愈
          solitude:    '#3B82F6',  // 孤独之美 — 海蓝: 深邃内省
          mystery:     '#6366F1',  // 神秘 — 靛蓝: 未知吸引
        },
      },
      fontFamily: {
        // Z-gen prefers rounded, friendly typefaces
        sans: ['"Nunito"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        display: ['"Quicksand"', '"Nunito"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        // Micro-interactions for emotional engagement
        'heart-beat': 'heartBeat 0.6s ease-in-out',
        'float-in': 'floatIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-soft': 'bounceSoft 0.8s ease-in-out',
        'fade-up': 'fadeUp 0.6s ease-out',
      },
      keyframes: {
        heartBeat: {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.3)' },
          '50%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
