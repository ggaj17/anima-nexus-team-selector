import { BookOpen, Sparkles, User, Users } from 'lucide-react';
import { ANIMAS_BY_ID } from '../data/animas';
import { ASPECTS } from '../data/aspects';
import { HEROES_BY_ID } from '../data/heroes';
import { TEAM_COMPS } from '../data/teamComps';
import { TRAITS } from '../data/traits';
import { TIER_META } from '../lib/team';
import { AspectBadge } from './Badges';
import { CreatureAvatar } from './CreatureAvatar';
import { HeroAvatar } from './HeroAvatar';
import { AspectIcon } from './Icons';

function eidoName(entry) {
  if (entry.custom) return entry.name;
  const hero = HEROES_BY_ID[entry.heroId];
  return entry.label || hero?.name || 'Eido';
}

function getActiveSynergies(comp) {
  const counts = new Map();

  comp.animaIds.forEach((id) => {
    const anima = ANIMAS_BY_ID[id];
    if (!anima) return;
    counts.set(anima.aspect, (counts.get(anima.aspect) || 0) + 1);
  });

  return [...counts.entries()]
    .map(([aspectId, count]) => {
      const aspect = ASPECTS[aspectId];
      const tier = [...aspect.tiers].reverse().find((entry) => count >= entry.count);
      return tier ? { aspect, count, tier } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.count - a.count || a.aspect.name.localeCompare(b.aspect.name));
}

function EidoCompCard({ entry, onOpenDetail }) {
  const hero = entry.heroId ? HEROES_BY_ID[entry.heroId] : null;
  const aspect = hero?.aspect || entry.aspect;
  const name = eidoName(entry);
  const role = hero?.role || entry.role || 'Eido';

  if (!hero) {
    return (
      <span className="team-comp-eido is-custom">
        <span className="team-comp-mc-avatar"><User size={19} /></span>
        <span className="team-comp-eido-copy">
          <strong>{name}</strong>
          <small>{role}</small>
        </span>
        {aspect && <AspectBadge aspect={aspect} size="sm" />}
      </span>
    );
  }

  return (
    <button
      type="button"
      className="team-comp-eido"
      onClick={() => onOpenDetail?.('hero', hero.id)}
      aria-label={`Ver detalhes de ${name}`}
    >
      <HeroAvatar hero={hero} className="team-comp-hero-avatar" />
      <span className="team-comp-eido-copy">
        <strong>{name}</strong>
        <small>{role}</small>
      </span>
      <AspectBadge aspect={hero.aspect} size="sm" />
    </button>
  );
}

function AnimaCompCard({ id, note, onOpenDetail }) {
  const anima = ANIMAS_BY_ID[id];
  if (!anima) return null;
  const aspect = ASPECTS[anima.aspect];
  const trait = TRAITS[anima.trait];

  return (
    <button
      type="button"
      className="team-comp-anima"
      style={{ '--unit-color': aspect.color }}
      onClick={() => onOpenDetail?.('anima', anima.id)}
      aria-label={`Ver detalhes de ${anima.name}`}
    >
      <CreatureAvatar anima={anima} className="team-comp-anima-avatar" />
      <span className="team-comp-anima-copy">
        <strong>{anima.name}</strong>
        <small>{trait.name}</small>
        <span className="team-comp-anima-aspect">{aspect.name}</span>
        {note && <em>{note}</em>}
      </span>
    </button>
  );
}

function TeamCompCard({ comp, index, onOpenDetail }) {
  const meta = TIER_META[comp.tier] || TIER_META.A;
  const names = comp.eidos.map(eidoName);
  const synergies = getActiveSynergies(comp);

  return (
    <article className="team-comp-card" style={{ '--comp-color': meta.color }}>
      <header className="team-comp-head">
        <span className="team-comp-tier">
          <b>{comp.tier}</b>
          <small>{meta.name}</small>
        </span>
        <span className="team-comp-head-copy">
          <strong>{names.join(' · ')}</strong>
          <small>{comp.eidos.length} Eidos · {comp.animaIds.length} Animas · guia da comunidade</small>
        </span>
        <span className="team-comp-synergies" aria-label="Sinergias ativas da composição">
          <span className="team-comp-synergy-label">Sinergias ativas</span>
          <span className="team-comp-synergy-list">
            {synergies.map(({ aspect, count, tier }) => (
              <span
                className="team-comp-synergy-chip"
                key={aspect.id}
                style={{ '--syn-color': aspect.color }}
                title={`${aspect.name}: ${count} Animas · ${tier.name}`}
              >
                <AspectIcon aspect={aspect.id} size={11} />
                <span>{aspect.name}</span>
                <b>{count}</b>
                <em>{tier.name}</em>
              </span>
            ))}
          </span>
        </span>
        <span className="team-comp-index">TIME {String(index + 1).padStart(2, '0')}</span>
      </header>

      <div className="team-comp-body">
        <div className="team-comp-roster">
          <div className="team-comp-section">
            <span className="team-comp-label"><Users size={12} /> Eidos</span>
            <div className="team-comp-eidos">
              {comp.eidos.map((entry) => (
                <EidoCompCard entry={entry} key={entry.heroId || entry.id} onOpenDetail={onOpenDetail} />
              ))}
            </div>
          </div>

          <div className="team-comp-section">
            <span className="team-comp-label"><Sparkles size={12} /> Animas</span>
            <div className="team-comp-animas">
              {comp.animaIds.map((id) => (
                <AnimaCompCard
                  id={id}
                  key={id}
                  note={comp.animaNotes?.[id]}
                  onOpenDetail={onOpenDetail}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="team-comp-guide">
          <span className="team-comp-label"><BookOpen size={12} /> Guia</span>
          <p>{comp.guide}</p>
        </div>
      </div>
    </article>
  );
}

export function TeamCompositions({ onOpenDetail }) {
  return (
    <div className="team-comp-list">
      {TEAM_COMPS.map((comp, index) => (
        <TeamCompCard comp={comp} index={index} key={comp.id} onOpenDetail={onOpenDetail} />
      ))}
    </div>
  );
}
