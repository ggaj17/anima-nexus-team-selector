import { ChevronRight, Info, Link2, Plus, Sparkles, Users, X, Zap } from 'lucide-react';
import { ASPECTS } from '../data/aspects';
import { HEROES_BY_ID } from '../data/heroes';
import { AspectBadge, TierBadge } from './Badges';
import { HeroAvatar } from './HeroAvatar';

export function EidosPanel({ heroIds, report, isPreset, onOpenPicker, onRemove, onOpenDetail }) {
  const filled = heroIds.filter(Boolean).length;

  return (
    <aside className="panel eidos-panel">
      <div className="panel-heading">
        <div className="panel-heading-title">
          <span className="panel-icon">
            <Users size={17} />
          </span>
          <div>
            <span className="eyebrow">RESSONÂNCIA</span>
            <h2>Eidos</h2>
          </div>
        </div>
        <span className="panel-counter">
          <strong>{filled}</strong>
          <span>/3</span>
        </span>
      </div>

      {isPreset && (
        <div className="preset-note">
          <Sparkles size={13} />
          Composição de exemplo carregada
        </div>
      )}

      <div className="eidos-stack">
        {heroIds.map((heroId, index) => {
          if (!heroId) {
            return (
              <button
                type="button"
                className="eido-empty"
                key={`empty-${index}`}
                onClick={() => onOpenPicker(index)}
              >
                <span className="eido-empty-sigil">
                  <Plus size={18} />
                </span>
                <span className="eido-empty-copy">
                  <strong>Convocar Eido</strong>
                  <small>Slot 0{index + 1} · vazio</small>
                </span>
                <ChevronRight size={16} className="muted-icon" />
              </button>
            );
          }

          const hero = HEROES_BY_ID[heroId];
          const aspect = ASPECTS[hero.aspect];
          const linkActive = report.heroLinks.some((link) => link.hero.id === hero.id);
          return (
            <article
              className={`eido-card ${linkActive ? 'has-link' : ''}`}
              key={hero.id}
              style={{ '--aspect-color': aspect.color, '--aspect-color-2': aspect.color2 }}
            >
              <span className="eido-number">0{index + 1}</span>
              <button
                type="button"
                className="eido-main"
                onClick={() => onOpenDetail('hero', hero.id)}
                aria-label={`Ver detalhes de ${hero.name}`}
              >
                <HeroAvatar hero={hero} className="eido-avatar" />
                <span className="eido-copy">
                  <span className="eido-name-row">
                    <strong className="eido-name">{hero.name}</strong>
                    <TierBadge tier={hero.tier} size="sm" />
                  </span>
                  <span className="eido-title">{hero.title}</span>
                  <span className="eido-badges">
                    <AspectBadge aspect={hero.aspect} size="sm" />
                    <span className="eido-role">{hero.role}</span>
                  </span>
                  <span className="eido-skill">
                    <Zap size={12} />
                    {hero.skill.name}
                  </span>
                  {linkActive && (
                    <span className="bond-indicator">
                      <Link2 size={11} />
                      Vínculo Nexus ativo
                    </span>
                  )}
                </span>
              </button>
              <button
                type="button"
                className="eido-remove"
                onClick={() => onRemove(index)}
                aria-label={`Remover ${hero.name}`}
                title="Remover Eido"
              >
                <X size={13} />
              </button>
            </article>
          );
        })}
      </div>

      <div className="panel-footnote">
        <Info size={13} />
        <span>Cada Eido traz uma habilidade, um bônus de Aspecto e um companheiro Anima exclusivo.</span>
      </div>
    </aside>
  );
}
