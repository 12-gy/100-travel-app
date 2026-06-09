/**
 * ============================================================
 * EmotionPill — The atomic UI element of the entire app
 *
 * 🧠 SUPER POWERS — Emotional Micro-Interaction Design:
 *
 * This component is the visual manifestation of our "emotion-first"
 * data philosophy. Each pill uses the emotion's color_hex to create:
 *
 * 1. A gradient background at 12% opacity → soft, dreamy, Gen Z
 * 2. A matching border at 30% opacity → definition without harshness
 * 3. The emoji as the primary visual anchor → universal, pre-language
 * 4. A gentle scale animation on hover (105%) → tactile, playful
 *
 * Why this works for Gen Z:
 * - Low-opacity color blocks feel "soft" not "loud"
 * - Emojis are native to Gen Z communication (they grew up with them)
 * - Rounded-full pills feel approachable, not clinical
 * - The interaction is "delightful micro" not "distracting macro"
 *
 * Active state: the pill fills with solid color + subtle shadow,
 * creating a satisfying "toggle on" feeling — like pressing a
 * physical button on a soft surface.
 * ============================================================
 */
import { memo } from 'react';

const EmotionPill = memo(function EmotionPill({
  emotion,
  isActive = false,
  onClick,
  size = 'md',
  showName = true,
}) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-0.5',
    md: 'text-sm px-3 py-1 gap-1',
    lg: 'text-base px-4 py-1.5 gap-1.5',
  };

  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center rounded-full font-semibold
        transition-all duration-200 select-none cursor-pointer
        whitespace-nowrap
        ${sizeClasses[size]}
        ${isActive
          ? `text-white scale-105 shadow-lg`
          : `text-gray-700 hover:scale-105`
        }
      `}
      style={{
        backgroundColor: isActive ? emotion.color_hex : `${emotion.color_hex}12`,
        border: `1px solid ${isActive ? emotion.color_hex : `${emotion.color_hex}30`}`,
        boxShadow: isActive ? `0 4px 14px ${emotion.color_hex}40` : 'none',
      }}
      title={`${emotion.emoji} ${emotion.display_name_cn} (强度: ${emotion.intensity}/10)`}
    >
      <span className="leading-none">{emotion.emoji}</span>
      {showName && <span>{emotion.display_name_cn}</span>}
    </button>
  );
});

export default EmotionPill;
