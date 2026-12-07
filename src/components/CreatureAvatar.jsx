import { useId, useState } from 'react';
import { ASPECTS } from '../data/aspects';
import { animaArtUrl } from '../lib/art';

const hashString = (value) => {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
};

function Ears({ variant, bodyFill }) {
  if (variant === 1) {
    return (
      <>
        <ellipse cx="41" cy="30" rx="8.5" ry="19" transform="rotate(-16 41 30)" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
        <ellipse cx="79" cy="30" rx="8.5" ry="19" transform="rotate(16 79 30)" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
        <ellipse cx="42" cy="31" rx="3.6" ry="12" transform="rotate(-16 42 31)" fill="rgba(255,255,255,.17)" />
        <ellipse cx="78" cy="31" rx="3.6" ry="12" transform="rotate(16 78 31)" fill="rgba(255,255,255,.17)" />
      </>
    );
  }
  if (variant === 2) {
    return (
      <>
        <circle cx="37" cy="36" r="12.5" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
        <circle cx="83" cy="36" r="12.5" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
        <circle cx="37" cy="36" r="5" fill="rgba(255,255,255,.13)" />
        <circle cx="83" cy="36" r="5" fill="rgba(255,255,255,.13)" />
      </>
    );
  }
  if (variant === 3) {
    return (
      <>
        <path d="M39 35C32 27 30 15 37 13c5-1 8 6 12 14Z" fill="#f1d6a8" stroke="rgba(255,255,255,.22)" strokeWidth="1.2" />
        <path d="M81 35c7-8 9-20 2-22-5-1-8 6-12 14Z" fill="#f1d6a8" stroke="rgba(255,255,255,.22)" strokeWidth="1.2" />
        <path d="M37 30c-2-5-2-9 0-11" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M83 30c2-5 2-9 0-11" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 4) {
    return (
      <>
        <path d="M42 36 38 17" stroke={bodyFill} strokeWidth="5" strokeLinecap="round" />
        <path d="M78 36 82 17" stroke={bodyFill} strokeWidth="5" strokeLinecap="round" />
        <circle cx="38" cy="16" r="5.2" fill={bodyFill} stroke="rgba(255,255,255,.24)" />
        <circle cx="82" cy="16" r="5.2" fill={bodyFill} stroke="rgba(255,255,255,.24)" />
        <circle cx="38" cy="16" r="1.8" fill="rgba(255,255,255,.8)" />
        <circle cx="82" cy="16" r="1.8" fill="rgba(255,255,255,.8)" />
      </>
    );
  }
  return (
    <>
      <path d="M32 45 37 17 55 32Z" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
      <path d="M88 45 83 17 65 32Z" fill={bodyFill} stroke="rgba(255,255,255,.18)" strokeWidth="1.2" />
      <path d="M38 35 41 24 48 33Z" fill="rgba(255,255,255,.18)" />
      <path d="M82 35 79 24 72 33Z" fill="rgba(255,255,255,.18)" />
    </>
  );
}

function TraitFlair({ trait, color }) {
  if (trait === 'cherubim') {
    return (
      <>
        <path d="M36 61C18 49 15 69 29 75c-8 7 2 16 14 6Z" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.28)" strokeWidth="1" />
        <path d="M84 61c18-12 21 8 7 14 8 7-2 16-14 6Z" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.28)" strokeWidth="1" />
      </>
    );
  }
  if (trait === 'hothead') {
    return (
      <path d="M60 8c6 8 2 12 1 15 5-2 7-6 7-10 7 10 5 22-8 25-13-3-15-15-8-25 0 4 2 8 7 10-1-3-5-7 1-15Z" fill={color} opacity=".85" />
    );
  }
  if (trait === 'mascot') {
    return (
      <path d="M46 23 50 12l7 7 3-12 5 12 8-6-2 12Z" fill={color} stroke="rgba(255,255,255,.4)" strokeWidth="1" />
    );
  }
  if (trait === 'mastermind') {
    return (
      <>
        <path d="M60 5 66 13 60 21 54 13Z" fill={color} stroke="rgba(255,255,255,.45)" strokeWidth="1" />
        <circle cx="60" cy="13" r="2.6" fill="rgba(255,255,255,.8)" />
      </>
    );
  }
  if (trait === 'gladiator') {
    return (
      <path d="M52 25c2-8 6-12 8-12s6 4 8 12c-3-2-5-3-8-3s-5 1-8 3Z" fill={color} stroke="rgba(255,255,255,.38)" strokeWidth="1" />
    );
  }
  if (trait === 'blaster') {
    return (
      <>
        <ellipse cx="60" cy="65" rx="47" ry="19" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="3 5" opacity=".55" transform="rotate(-12 60 65)" />
        <circle cx="105" cy="55" r="2.4" fill={color} />
      </>
    );
  }
  if (trait === 'biggun') {
    return (
      <>
        <circle cx="60" cy="62" r="44" fill="none" stroke={color} strokeWidth=".9" strokeDasharray="2 7" opacity=".5" />
        <path d="M60 14v8M60 102v8M16 62h8M96 62h8" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
      </>
    );
  }
  if (trait === 'spook') {
    return (
      <path d="M42 91c0 12 7 17 18 17s18-5 18-17c-4 4-7-2-10 2-3-4-5 2-8-2-3 4-5-2-8 2-3-4-6 2-10-2Z" fill="rgba(255,255,255,.09)" stroke={color} strokeWidth=".8" opacity=".8" />
    );
  }
  if (trait === 'explorer') {
    return (
      <path d="M31 45c16-9 42-9 58 0l-2 6c-16-7-38-7-54 0Z" fill={color} opacity=".48" />
    );
  }
  if (trait === 'striker') {
    return (
      <path d="M76 58 69 69l6 1-4 10 12-14-6-1 3-7Z" fill={color} opacity=".72" />
    );
  }
  return null;
}

function FrontFlair({ trait, color }) {
  if (trait === 'protector') {
    return (
      <path d="M60 72c-6-3-10-4-13-4v9c0 8 5 13 13 17 8-4 13-9 13-17v-9c-3 0-7 1-13 4Z" fill={color} opacity=".42" stroke="rgba(255,255,255,.55)" strokeWidth="1" />
    );
  }
  if (trait === 'explorer') {
    return (
      <>
        <path d="M31 43c16-8 42-8 58 0l-1 5c-18-6-38-6-56 0Z" fill={color} opacity=".62" />
        <path d="M81 43l7-3-2 7Z" fill={color} opacity=".85" />
      </>
    );
  }
  if (trait === 'striker') {
    return (
      <path d="M78 58 71 68l5 1-3 9 11-13-5-1 3-6Z" fill={color} opacity=".9" />
    );
  }
  if (trait === 'gladiator') {
    return (
      <path d="M52 28c2-5 5-8 8-8s6 3 8 8c-3-1-5-2-8-2s-5 1-8 2Z" fill={color} opacity=".8" />
    );
  }
  return null;
}

export function CreatureAvatar({ anima, size = null, className = '' }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const aspect = ASPECTS[anima.aspect];
  const hash = hashString(anima.id);
  const variant = hash % 5;
  const bodyFill = `url(#body-${rawId})`;
  const bgId = `bg-${rawId}`;
  const bodyId = `body-${rawId}`;
  const glowId = `glow-${rawId}`;
  const style = {
    '--avatar-color': aspect.color,
    '--avatar-color-2': aspect.color2,
    ...(size ? { width: size, height: size } : {}),
  };
  const [artFailed, setArtFailed] = useState(false);
  const artId = Object.prototype.hasOwnProperty.call(anima, 'artId') ? anima.artId : anima.id;
  const showArt = artId !== null && !artFailed;

  return (
    <div className={`creature-avatar ${className}`} style={style} aria-hidden="true">
      {showArt ? (
        <img
          className="creature-avatar-img"
          src={animaArtUrl(artId)}
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
          onError={() => setArtFailed(true)}
        />
      ) : (
      <svg viewBox="0 0 120 120" role="presentation">
        <defs>
          <radialGradient id={bgId} cx="50%" cy="34%" r="72%">
            <stop offset="0%" stopColor={aspect.color} stopOpacity=".42" />
            <stop offset="58%" stopColor={aspect.color2} stopOpacity=".16" />
            <stop offset="100%" stopColor="#05060d" stopOpacity=".94" />
          </radialGradient>
          <linearGradient id={bodyId} x1="24" y1="18" x2="92" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".94" />
            <stop offset="18%" stopColor={aspect.color} />
            <stop offset="100%" stopColor={aspect.color2} />
          </linearGradient>
          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="60" cy="60" r="59" fill={`url(#${bgId})`} />
        <circle cx="60" cy="60" r="57" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1" />
        <circle cx="60" cy="60" r="52" fill="none" stroke={aspect.color} strokeWidth=".7" strokeDasharray="1.5 5" opacity=".42" />
        <path d="M60 3v6M60 111v6M3 60h6M111 60h6" stroke={aspect.color} strokeWidth="1" opacity=".6" />

        <g opacity=".55">
          <circle cx="26" cy="42" r="1.5" fill="#fff" />
          <circle cx="95" cy="34" r="1" fill="#fff" />
          <circle cx="100" cy="82" r="1.7" fill={aspect.color} />
          <circle cx="22" cy="84" r="1.1" fill={aspect.color} />
          <path d="M30 22l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#fff" opacity=".6" />
          <path d="M92 92l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8Z" fill="#fff" opacity=".45" />
        </g>

        <TraitFlair trait={anima.trait} color={aspect.color} />

        <ellipse cx="60" cy="105" rx="28" ry="5.5" fill="#000" opacity=".35" />
        <Ears variant={variant} bodyFill={bodyFill} />

        <ellipse cx="35" cy="85" rx="7" ry="13" fill={bodyFill} opacity=".9" transform="rotate(15 35 85)" />
        <ellipse cx="85" cy="85" rx="7" ry="13" fill={bodyFill} opacity=".9" transform="rotate(-15 85 85)" />
        <ellipse cx="60" cy="82" rx="28" ry="25" fill={bodyFill} stroke="rgba(255,255,255,.22)" strokeWidth="1.2" />
        <ellipse cx="60" cy="87" rx="16" ry="13" fill="rgba(255,255,255,.14)" />

        <circle cx="60" cy="53" r="31" fill={bodyFill} stroke="rgba(255,255,255,.23)" strokeWidth="1.3" />
        <ellipse cx="60" cy="42" rx="19" ry="11" fill="rgba(255,255,255,.13)" />

        <ellipse cx="49" cy="55" rx="3.6" ry="5.3" fill="#090a14" />
        <ellipse cx="71" cy="55" rx="3.6" ry="5.3" fill="#090a14" />
        <circle cx="50.2" cy="53.2" r="1.35" fill="#fff" />
        <circle cx="72.2" cy="53.2" r="1.35" fill="#fff" />
        <circle cx="48.2" cy="57.4" r=".7" fill={aspect.color} />
        <circle cx="70.2" cy="57.4" r=".7" fill={aspect.color} />

        <circle cx="40" cy="64" r="3.4" fill="#ff8fbf" opacity=".22" />
        <circle cx="80" cy="64" r="3.4" fill="#ff8fbf" opacity=".22" />

        <path d="M56 64.5c2 3 6 3 8 0" fill="none" stroke="#090a14" strokeWidth="1.7" strokeLinecap="round" opacity=".8" />
        <path d="M60 33l2.2 4.2L66 39l-3.8 1.8L60 45l-2.2-4.2L54 39l3.8-1.8Z" fill={aspect.color} filter={`url(#${glowId})`} opacity=".9" />

        <FrontFlair trait={anima.trait} color={aspect.color} />
        <ellipse cx="47" cy="102" rx="9" ry="4.5" fill={bodyFill} opacity=".8" />
        <ellipse cx="73" cy="102" rx="9" ry="4.5" fill={bodyFill} opacity=".8" />
      </svg>
      )}
    </div>
  );
}
