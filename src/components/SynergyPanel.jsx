import { Link2, Sparkles, Zap } from 'lucide-react';
import { TRAIT_LIST } from '../data/traits';
import { AspectIcon, TraitIcon } from './Icons';

const initials = (name) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

function SynergyCard({ group, resonanceHeroes }) {
  const color = group.data.color;
  const displayTier = group.activeTier || group.nextTier || group.availableTiers[0];
  const remaining = group.nextTier ? group.nextTier.count - group.count : 0;

  return (
    <article
      className={`synergy-card ${group.activeTier ? 'is-active' : ''} ${group.fullyActive ? 'is-maxed' : ''}`}
      style={{ '--syn-color': color }}
    >
      <div className="synergy-top">
        <span className="synergy-icon">
          <AspectIcon aspect={group.key} size={16} />
        </span>
        <div className="synergy-title">
          <strong>{group.data.name}</strong>
          <span>{group.activeTier ? group.activeTier.name : group.nextTier ? 'Ainda inativo' : 'Sem breakpoint'}</span>
        </div>
        <span className="synergy-count">
          {group.count}
          <i>/{group.nextTier?.count || Math.max(group.count, group.maxTier?.count || group.count)}</i>
        </span>
      </div>

      <div className="synergy-pips" aria-label={`Progresso da sinergia ${group.data.name}`}>
        {group.availableTiers.map((tier) => (
          <span
            key={tier.count}
            className={`synergy-pip ${group.count >= tier.count ? 'is-filled' : ''}`}
            title={`${tier.count} unidades: ${tier.name}`}
          >
            <i />
            {tier.count}
          </span>
        ))}
      </div>

      <p className="synergy-effect">{group.data.effect}</p>

      <p className="synergy-desc">
        {!group.activeTier && remaining > 0 && (
          <span className="synergy-inactive-label">Faltam {remaining} · </span>
        )}
        {displayTier?.desc}
      </p>

      <div className="synergy-bottom">
        <div className="synergy-units" aria-label="Unidades contribuindo">
          {group.units.slice(0, 5).map((unit) => (
            <span className="synergy-unit-dot" key={unit.id} title={unit.name}>
              {initials(unit.name)}
            </span>
          ))}
          {group.units.length > 5 && <span className="synergy-unit-more">+{group.units.length - 5}</span>}
        </div>
        {resonanceHeroes?.length > 0 && (
          <span className="echo-chip">
            <Zap size={10} />
            Eco {resonanceHeroes.map((hero) => hero.name).join(' + ')}
          </span>
        )}
      </div>
    </article>
  );
}

export function SynergyPanel({ report }) {
  return (
    <aside className="panel synergy-panel">
      <div className="panel-heading">
        <div className="panel-heading-title">
          <span className="panel-icon">
            <Sparkles size={17} />
          </span>
          <div>
            <span className="eyebrow">CONEXÕES</span>
            <h2>Sinergias</h2>
          </div>
        </div>
        <span className="panel-counter panel-counter-accent">
          <strong>{report.activeAspects.length}</strong>
          <span>ativas</span>
        </span>
      </div>

      <div className="synergy-scope-note">
        <span className="scope-tag is-visible">
          <AspectIcon aspect="reality" size={12} />
          Aspecto <b>sinergia visível</b>
        </span>
        <span className="scope-tag is-implicit">
          <TraitIcon trait="shooter" size={12} />
          Traço <b>implícito</b>
        </span>
      </div>

      <div className="synergy-scroll">
        {report.aspectGroups.length > 0 ? (
          report.aspectGroups.map((group) => (
            <SynergyCard
              key={group.key}
              group={group}
              resonanceHeroes={report.resonances.filter((hero) => hero.aspect === group.key)}
            />
          ))
        ) : (
          <div className="synergy-empty">
            <span className="synergy-empty-orbit">
              <AspectIcon aspect="reality" size={28} />
              <span />
              <span />
            </span>
            <strong>O Nexus ainda está em silêncio</strong>
            <p>Convoque Animas para revelar as sinergias de Aspecto e os bônus de equipe.</p>
          </div>
        )}
      </div>

      <div className="synergy-footer">
        <details className="implicit-traits">
          <summary>
            <span className="implicit-traits-summary">
              <TraitIcon trait="shooter" size={13} />
              Traços em campo
              <em>implícito</em>
            </span>
            <span className="implicit-traits-types">{TRAIT_LIST.length} tipos</span>
          </summary>
          <div className="implicit-trait-list">
            {TRAIT_LIST.map((trait) => {
              const group = report.roleGroups.find((role) => role.key === trait.id);
              const count = group?.count || 0;
              return (
                <span
                  className={`implicit-trait-chip ${count === 0 ? 'is-empty' : ''}`}
                  key={trait.id}
                  style={{ '--trait-color': trait.color }}
                >
                  <TraitIcon trait={trait.id} size={11} />
                  {trait.name}
                  <b>{count}</b>
                </span>
              );
            })}
          </div>
          {report.roleGroups.length === 0 && (
            <p className="implicit-traits-note">Nenhum Anima em campo.</p>
          )}
          <p className="implicit-traits-note">
            Traços definem posição e comportamento automático — Atirador, Estrategista, Explorador,
            Protetor ou Mascote. Eles não ativam breakpoints de sinergia.
          </p>
        </details>

        <span className="synergy-footer-title">
          <Link2 size={13} />
          Vínculos de Eidos
        </span>
        {report.heroLinks.length > 0 ? (
          <div className="synergy-link-list">
            {report.heroLinks.map(({ hero, anima }) => (
              <span className="synergy-link-chip" key={hero.id}>
                <span
                  className="link-avatar"
                  style={{ '--link-color': report.aspectGroups.find((g) => g.key === hero.aspect)?.data.color }}
                >
                  {initials(hero.name)}
                </span>
                <span>{hero.name} <i>→</i> {anima.name}</span>
              </span>
            ))}
          </div>
        ) : (
          <p className="synergy-footer-empty">Coloque companheiros de Eidos em campo para ativar bônus exclusivos.</p>
        )}
        <div className="synergy-legend">
          <span><i className="legend-dot is-active" /> ativo</span>
          <span><i className="legend-dot" /> incompleto</span>
        </div>
      </div>
    </aside>
  );
}
