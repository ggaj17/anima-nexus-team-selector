import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Info, Layers, RotateCcw, Search, Sparkles, Users, X } from 'lucide-react';
import { ANIMAS, ANIMAS_BY_ID } from '../data/animas';
import { ASPECT_LIST } from '../data/aspects';
import { AspectIcon, NexusGlyph } from './Icons';
import { CreatureAvatar } from './CreatureAvatar';

const PLAYABLE_ANIMAS = ANIMAS.filter((anima) => !anima.special);

const UNITS_BY_ASPECT = PLAYABLE_ANIMAS.reduce((acc, anima) => {
  if (!acc[anima.aspect]) acc[anima.aspect] = [];
  acc[anima.aspect].push(anima);
  return acc;
}, {});

for (const units of Object.values(UNITS_BY_ASPECT)) {
  units.sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name));
}

function AspectGuideCard({ aspect, units, teamCount }) {
  const tiers = aspect.tiers;
  const reachedTier = [...tiers].reverse().find((tier) => teamCount >= tier.count) || null;
  const maxReachable = [...tiers].reverse().find((tier) => units.length >= tier.count) || tiers[0];
  const visibleUnits = units.slice(0, 6);

  return (
    <article
      className={`aspect-guide-card ${teamCount > 0 ? 'is-in-team' : ''}`}
      style={{ '--guide-color': aspect.color, '--guide-color-2': aspect.color2 }}
    >
      <header className="aspect-guide-head">
        <span className="aspect-guide-icon">
          <AspectIcon aspect={aspect.id} size={23} />
        </span>
        <div className="aspect-guide-title">
          <span className="eyebrow">{aspect.en}</span>
          <h2>{aspect.name}</h2>
        </div>
        <span className="aspect-guide-count">
          <b>{units.length}</b>
          <span>Animas</span>
        </span>
      </header>

      <p className="aspect-guide-effect">{aspect.effect}</p>

      <div className="aspect-unit-strip">
        <span className="aspect-unit-avatars">
          {visibleUnits.map((unit) => (
            <span className="aspect-unit-avatar" key={unit.id} title={unit.name}>
              <CreatureAvatar anima={unit} />
            </span>
          ))}
          {units.length > visibleUnits.length && (
            <span className="aspect-unit-more">+{units.length - visibleUnits.length}</span>
          )}
        </span>
        <span className={`aspect-team-count ${teamCount > 0 ? 'is-active' : ''}`}>
          No time <b>{teamCount}</b>
        </span>
      </div>

      <ol className="aspect-tier-list">
        {tiers.map((tier) => {
          const reachable = units.length >= tier.count;
          const reached = teamCount >= tier.count;
          const current = reachedTier?.count === tier.count;
          return (
            <li
              className={`aspect-tier-row ${reached ? 'is-reached' : ''} ${current ? 'is-current' : ''} ${!reachable ? 'is-locked' : ''}`}
              key={`${aspect.id}-${tier.count}`}
            >
              <span className="aspect-tier-count">
                <b>{tier.count}</b>
                <small>Animas</small>
              </span>
              <span className="aspect-tier-copy">
                <span className="aspect-tier-name">
                  {tier.name}
                  {current && <em>Ativo no seu time</em>}
                  {!reachable && <em className="is-locked">Roster insuficiente</em>}
                </span>
                <p>{tier.desc}</p>
              </span>
            </li>
          );
        })}
      </ol>

      <footer className="aspect-guide-foot">
        <span>
          <Layers size={13} />
          Breakpoints: {tiers.map((tier) => tier.count).join(' · ')}
        </span>
        <span>Máx. no roster: {maxReachable?.count || 0}</span>
      </footer>
    </article>
  );
}

export function SynergiesPage({ boardIds = [] }) {
  const [query, setQuery] = useState('');
  const gridRef = useRef(null);

  const teamCounts = useMemo(
    () =>
      boardIds.reduce((acc, id) => {
        if (!id) return acc;
        const anima = ANIMAS_BY_ID[id];
        if (anima) acc[anima.aspect] = (acc[anima.aspect] || 0) + 1;
        return acc;
      }, {}),
    [boardIds],
  );

  const filteredAspects = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...ASPECT_LIST]
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter((aspect) => {
        const units = UNITS_BY_ASPECT[aspect.id] || [];
        const haystack = [
          aspect.name,
          aspect.en,
          aspect.lore,
          aspect.effect,
          ...units.map((unit) => `${unit.name} ${unit.nameEn || ''} ${unit.ability?.name || ''} ${unit.ability?.desc || ''} ${unit.lore || ''}`),
          ...aspect.tiers.flatMap((tier) => [tier.name, tier.desc, String(tier.count)]),
        ]
          .join(' ')
          .toLowerCase();
        return !term || haystack.includes(term);
      });
  }, [query]);

  const equalizeCards = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.style.removeProperty('--aspect-card-height');
    const cards = [...grid.querySelectorAll('.aspect-guide-card')];
    if (cards.length === 0) return;
    const height = Math.max(...cards.map((card) => card.getBoundingClientRect().height));
    grid.style.setProperty('--aspect-card-height', `${Math.ceil(height)}px`);
  }, []);

  useLayoutEffect(() => {
    equalizeCards();
  }, [equalizeCards, filteredAspects]);

  useEffect(() => {
    window.addEventListener('resize', equalizeCards);
    document.fonts?.ready.then(equalizeCards);
    return () => window.removeEventListener('resize', equalizeCards);
  }, [equalizeCards]);

  return (
    <section className="tier-page synergy-page">
      <div className="tier-hero">
        <div className="tier-hero-copy">
          <span className="eyebrow">BASE DE SINERGIAS // ASPECTOS</span>
          <h1>
            Sinerg<span className="gradient-text">ias</span>
          </h1>
          <p>
            Cada Aspecto é uma sinergia visível. Os breakpoints mostram quantos Animas do mesmo
            Aspecto você precisa colocar em campo para ativar cada tier — e o efeito exato de cada um.
          </p>
          <div className="tier-hero-chips">
            <span><Sparkles size={13} /> {ASPECT_LIST.length} Aspectos</span>
            <span><Users size={13} /> {PLAYABLE_ANIMAS.length} Animas jogáveis</span>
            <span><Layers size={13} /> Breakpoints oficiais</span>
          </div>
        </div>
        <div className="tier-hero-emblem">
          <span className="tier-emblem-orbit tier-emblem-orbit-a" />
          <span className="tier-emblem-orbit tier-emblem-orbit-b" />
          <span className="tier-emblem-glyph"><NexusGlyph size={76} /></span>
          <span className="tier-emblem-label">NEXUS // SYNERGY</span>
          <span className="tier-emblem-code">BETA · 2026</span>
        </div>
      </div>

      <div className="synergy-db-board panel">
        <div className="synergy-db-toolbar">
          <div className="synergy-db-toolbar-copy">
            <span className="eyebrow">BREAKPOINTS OFICIAIS DA BETA</span>
            <strong>O que cada Aspecto faz</strong>
            <p>
              Todos os cards mostram a lista completa de tiers oficiais. Tiers que o roster atual
              ainda não alcança aparecem marcados, mas continuam visíveis.
            </p>
          </div>
          <label className="search-field synergy-db-search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar Aspecto, tier, efeito ou Anima..."
              aria-label="Buscar sinergia"
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Limpar busca">
                <X size={13} />
              </button>
            )}
          </label>
        </div>

        <div className="synergy-db-meta">
          <span><Sparkles size={13} /> {filteredAspects.length} de {ASPECT_LIST.length} Aspectos</span>
          <span><Layers size={13} /> Número = Animas do Aspecto em campo</span>
          <span><Info size={13} /> Traços são implícitos e não entram nos breakpoints</span>
        </div>

        {filteredAspects.length === 0 ? (
          <div className="tier-empty">
            <Search size={24} />
            <strong>Nenhuma sinergia encontrada</strong>
            <p>Tente outro Aspecto, tier ou nome de Anima.</p>
            <button type="button" className="button button-ghost" onClick={() => setQuery('')}>
              <RotateCcw size={13} />
              Limpar busca
            </button>
          </div>
        ) : (
          <div className="aspect-guide-grid" ref={gridRef}>
            {filteredAspects.map((aspect) => (
              <AspectGuideCard
                aspect={aspect}
                key={aspect.id}
                teamCount={teamCounts[aspect.id] || 0}
                units={UNITS_BY_ASPECT[aspect.id] || []}
              />
            ))}
          </div>
        )}
      </div>

      <div className="tier-note">
        <span className="tier-note-icon"><Sparkles size={15} /></span>
        <p>
          <strong>Como funciona:</strong> o número destacado em cada tier é a quantidade de Animas
          daquele Aspecto necessária em campo. Um time de 8 pode ativar vários breakpoints ao mesmo
          tempo. Apenas Aspectos geram sinergia; os cinco Traços (Atirador, Estrategista, Explorador,
          Protetor e Mascote) são funções implícitas de posicionamento. Dados revisados na build
          atual da beta; valores podem mudar.
        </p>
      </div>
    </section>
  );
}
