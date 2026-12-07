import { Star } from 'lucide-react';
import { ASPECTS } from '../data/aspects';
import { TRAITS } from '../data/traits';
import { TIER_META } from '../lib/team';
import { AspectIcon, TraitIcon } from './Icons';

export function AspectBadge({ aspect, size = 'md', showIcon = true, className = '' }) {
  const data = ASPECTS[aspect];
  if (!data) return null;
  return (
    <span
      className={`badge aspect-badge badge-${size} ${className}`}
      style={{ '--badge-color': data.color, '--badge-color-2': data.color2 }}
      title={`Aspecto ${data.name}`}
    >
      {showIcon && <AspectIcon aspect={aspect} size={size === 'sm' ? 11 : 13} />}
      <span>{data.name}</span>
    </span>
  );
}

export function TraitBadge({ trait, size = 'md', showIcon = true, className = '' }) {
  const data = TRAITS[trait];
  if (!data) return null;
  return (
    <span
      className={`badge trait-badge badge-${size} ${className}`}
      style={{ '--badge-color': data.color }}
      title={`Traço ${data.name}`}
    >
      {showIcon && <TraitIcon trait={trait} size={size === 'sm' ? 11 : 13} />}
      <span>{data.name}</span>
    </span>
  );
}

export function TierBadge({ tier, size = 'md', withLabel = false, className = '' }) {
  const meta = TIER_META[tier];
  if (!meta) return null;
  return (
    <span
      className={`badge tier-badge badge-${size} ${className}`}
      style={{ '--badge-color': meta.color }}
      title={`Tier ${tier} · ${meta.name}`}
    >
      <strong>{tier}</strong>
      {withLabel && <span>{meta.name}</span>}
    </span>
  );
}

export function RarityStars({ rarity = 5, size = 10, className = '' }) {
  return (
    <span className={`rarity-stars ${className}`} aria-label={`${rarity} estrelas`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={1.4}
          className={index < rarity ? 'is-filled' : 'is-empty'}
          fill={index < rarity ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  );
}
