import {
  Sparkles,
  Flame,
  Sun,
  Moon,
  Heart,
  Brain,
  EyeOff,
  Shuffle,
  Gem,
  Skull,
  Pizza,
  Cookie,
  Swords,
  Crown,
  Dumbbell,
  Smile,
  Bird,
  Coins,
  Shield,
  Sword,
  Orbit,
  Compass,
  Feather,
  Crosshair,
  Ghost,
} from 'lucide-react';

const ASPECT_ICONS = {
  reality: Sparkles,
  hate: Flame,
  light: Sun,
  dark: Moon,
  love: Heart,
  memory: Brain,
  oblivion: EyeOff,
  change: Shuffle,
  beauty: Gem,
  ugliness: Skull,
  insatiability: Pizza,
  satiation: Cookie,
  competition: Swords,
  pride: Crown,
  strength: Dumbbell,
  joy: Smile,
  peace: Bird,
  prosperity: Coins,
};

const TRAIT_ICONS = {
  shooter: Crosshair,
  strategist: Brain,
  explorer: Compass,
  protector: Shield,
  mascot: Crown,
  striker: Sword,
  blaster: Orbit,
  mastermind: Brain,
  gladiator: Swords,
  cherubim: Feather,
  hothead: Flame,
  biggun: Crosshair,
  spook: Ghost,
};

export function AspectIcon({ aspect, size = 16, strokeWidth = 1.9, ...props }) {
  const Icon = ASPECT_ICONS[aspect] || Sparkles;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}

export function TraitIcon({ trait, size = 16, strokeWidth = 1.9, ...props }) {
  const Icon = TRAIT_ICONS[trait] || Shield;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}

export function NexusGlyph({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 3 44 24 24 45 4 24 24 3Z" stroke="currentColor" strokeWidth="1.3" opacity="0.38" />
      <path d="M24 9 38 24 24 39 10 24 24 9Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 15 32 24 24 33 16 24 24 15Z" fill="currentColor" />
      <path d="M24 0v8M24 40v8M0 24h8M40 24h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 5" opacity="0.7" />
    </svg>
  );
}

export function SparkMark({ size = 14, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M10 0c.6 5.7 4.3 9.4 10 10-5.7.6-9.4 4.3-10 10-.6-5.7-4.3-9.4-10-10C5.7 9.4 9.4 5.7 10 0Z" fill="currentColor" />
    </svg>
  );
}
