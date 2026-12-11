import { useState } from 'react';
import { ASPECTS } from '../data/aspects';
import { heroPortraitUrl } from '../lib/art';
import { AspectIcon, SparkMark } from './Icons';

const initialsFor = (name) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

const hashString = (value) => {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
};

export function HeroAvatar({ hero, size = null, className = '' }) {
  const aspect = ASPECTS[hero.aspect];
  const variant = hashString(hero.id) % 3;
  const [artLoaded, setArtLoaded] = useState(false);
  const [artFailed, setArtFailed] = useState(false);
  const style = {
    '--hero-color': aspect.color,
    '--hero-color-2': aspect.color2,
    '--hero-rotation': `${variant * 30}deg`,
    ...(size ? { width: size, height: size } : {}),
  };

  return (
    <div className={`hero-avatar ${artLoaded ? 'has-art' : ''} ${className}`} style={style} aria-hidden="true">
      <span className="hero-avatar-glow" />
      <span className="hero-avatar-grid" />
      <svg className="hero-avatar-rings" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,.13)" strokeWidth="1" />
        <circle cx="60" cy="60" r="43" stroke="currentColor" strokeWidth=".8" strokeDasharray="2 7" />
        <path d="M60 4v9M60 107v9M4 60h9M107 60h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
        <path d="M60 12 69 24 60 36 51 24Z" stroke="currentColor" strokeWidth="1" opacity=".6" />
      </svg>
      {!artFailed && (
        <img
          className="hero-avatar-img"
          src={hero.portrait || heroPortraitUrl(hero.id)}
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
          onLoad={() => setArtLoaded(true)}
          onError={() => setArtFailed(true)}
        />
      )}
      <span className="hero-avatar-icon">
        <AspectIcon aspect={hero.aspect} size={15} />
      </span>
      {!artLoaded && <span className="hero-avatar-mono">{initialsFor(hero.name)}</span>}
      <span className="hero-avatar-code">EIDOS · {hero.id.slice(0, 3).toUpperCase()}</span>
      <SparkMark className="hero-avatar-spark" size={11} />
    </div>
  );
}
