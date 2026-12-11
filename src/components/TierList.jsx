import { useMemo, useState } from 'react';
import { ChevronRight, Crown, RotateCcw, Search, Sparkles, Users, X } from 'lucide-react';
import { ANIMAS } from '../data/animas';
import { ASPECTS, ASPECT_LIST } from '../data/aspects';
import { HEROES } from '../data/heroes';
import { TRAITS, TRAIT_LIST } from '../data/traits';
import { TIER_META, TIER_ORDER } from '../lib/team';
import { TEAM_COMPS } from '../data/teamComps';
import { AspectBadge, TraitBadge } from './Badges';
import { CreatureAvatar } from './CreatureAvatar';
import { HeroAvatar } from './HeroAvatar';
import { NexusGlyph } from './Icons';
import { TeamCompositions } from './TeamCompositions';

const TIER_ANIMAS = ANIMAS.filter((anima) => !anima.special);

function TierUnitCard({ unit, kind, onOpen }) {
  const aspect = ASPECTS[unit.aspect];
  return (
    <button
      type="button"
      className="tier-unit-card"
      style={{ '--unit-color': aspect.color, '--unit-color-2': aspect.color2 }}
      onClick={() => onOpen(kind === 'hero' ? 'hero' : 'anima', unit.id)}
    >
      {kind === 'hero' ? (
        <HeroAvatar hero={unit} className="tier-avatar" />
      ) : (
        <CreatureAvatar anima={unit} className="tier-avatar" />
      )}
      <span className="tier-unit-copy">
        <strong>{unit.name}</strong>
        <small>{kind === 'hero' ? unit.role : TRAITS[unit.trait].name}</small>
        <span className="tier-unit-tags">
          <AspectBadge aspect={unit.aspect} size="sm" />
          {kind === 'anima' && <TraitBadge trait={unit.trait} size="sm" />}
          {unit.special && <span className="special-badge">Especial</span>}
        </span>
      </span>
      <span className="tier-unit-action">
        <ChevronRight size={13} />
      </span>
    </button>
  );
}

export function TierList({ onOpenDetail }) {
  const [kind, setKind] = useState('anima');
  const [query, setQuery] = useState('');
  const [aspectFilter, setAspectFilter] = useState('all');
  const [traitFilter, setTraitFilter] = useState('all');

  const isHero = kind === 'hero';
  const isTeams = kind === 'teams';

  const filtered = useMemo(() => {
    if (isTeams) return [];
    const term = query.trim().toLowerCase();
    const source = isHero ? HEROES : TIER_ANIMAS;
    return source
      .filter((unit) => {
        const aspectName = ASPECTS[unit.aspect].name;
        const traitName = unit.trait ? TRAITS[unit.trait].name : '';
        const secondary = unit.title || unit.role || unit.ability?.desc || unit.lore || '';
        const haystack = `${unit.name} ${unit.nameEn || ''} ${aspectName} ${traitName} ${secondary}`.toLowerCase();
        const matchesAspect = aspectFilter === 'all' || unit.aspect === aspectFilter;
        const matchesTrait = isHero || traitFilter === 'all' || unit.trait === traitFilter;
        return matchesAspect && matchesTrait && (!term || haystack.includes(term));
      })
      .sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name));
  }, [isHero, isTeams, query, aspectFilter, traitFilter]);

  const grouped = useMemo(
    () =>
      TIER_ORDER.reduce((acc, tier) => {
        acc[tier] = filtered.filter((unit) => unit.tier === tier);
        return acc;
      }, {}),
    [filtered],
  );

  const hasFilters = query || aspectFilter !== 'all' || (!isHero && traitFilter !== 'all');
  const tiersToShow = TIER_ORDER.filter((tier) => grouped[tier].length > 0);

  const changeKind = (nextKind) => {
    setKind(nextKind);
    setAspectFilter('all');
    setTraitFilter('all');
  };

  const clearFilters = () => {
    setQuery('');
    setAspectFilter('all');
    setTraitFilter('all');
  };

  return (
    <section className="tier-page">
      <div className="tier-hero">
        <div className="tier-hero-copy">
          <h1>
            Tier <span className="gradient-text">Lists</span>
          </h1>
          <div className="tier-hero-chips">
            <span><Users size={13} /> {HEROES.length} Eidos</span>
            <span><Sparkles size={13} /> {TIER_ANIMAS.length} Animas</span>
            <span><Crown size={13} /> {ASPECT_LIST.length} Aspectos</span>
          </div>
        </div>
        <div className="tier-hero-emblem">
          <span className="tier-emblem-orbit tier-emblem-orbit-a" />
          <span className="tier-emblem-orbit tier-emblem-orbit-b" />
          <span className="tier-emblem-glyph"><NexusGlyph size={76} /></span>
          <span className="tier-emblem-label">NEXUS // META</span>
          <span className="tier-emblem-code">S·A·B·C</span>
        </div>
      </div>

      <div className="tier-board panel">
        <div className="tier-toolbar">
          <div className="segmented-control" role="tablist" aria-label="Tipo de tier list">
            <button
              type="button"
              role="tab"
              aria-selected={kind === 'anima'}
              className={kind === 'anima' ? 'is-active' : ''}
              onClick={() => changeKind('anima')}
            >
              Animas <span>{TIER_ANIMAS.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isHero}
              className={isHero ? 'is-active' : ''}
              onClick={() => changeKind('hero')}
            >
              Eidos <span>{HEROES.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isTeams}
              className={isTeams ? 'is-active' : ''}
              onClick={() => changeKind('teams')}
            >
              Times <span>{TEAM_COMPS.length}</span>
            </button>
          </div>

          {!isTeams && (
            <div className="tier-filters">
              <label className="search-field tier-search">
                <Search size={15} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={isHero ? 'Buscar Eido...' : 'Buscar Anima...'}
                  aria-label={isHero ? 'Buscar Eido' : 'Buscar Anima'}
                />
                {query && (
                  <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Limpar busca">
                    <X size={13} />
                  </button>
                )}
              </label>
              <select value={aspectFilter} onChange={(event) => setAspectFilter(event.target.value)} aria-label="Filtrar por Aspecto">
                <option value="all">Aspecto: todos</option>
                {ASPECT_LIST.map((aspect) => (
                  <option key={aspect.id} value={aspect.id}>{aspect.name}</option>
                ))}
              </select>
              {!isHero && (
                <select value={traitFilter} onChange={(event) => setTraitFilter(event.target.value)} aria-label="Filtrar por Traço">
                  <option value="all">Traço: todos</option>
                  {TRAIT_LIST.map((trait) => (
                    <option key={trait.id} value={trait.id}>{trait.name}</option>
                  ))}
                </select>
              )}
              {hasFilters && (
                <button type="button" className="button button-ghost filter-reset" onClick={clearFilters}>
                  <RotateCcw size={13} />
                  Limpar
                </button>
              )}
            </div>
          )}
        </div>

        {isTeams ? (
          <div className="tier-meta-bar">
            <span>
              <strong>{TEAM_COMPS.length}</strong> composições
            </span>
            <span className="tier-meta-legend">
              {[...new Set(TEAM_COMPS.map((comp) => comp.tier))].map((tier) => (
                <span key={tier} style={{ '--tier-color': TIER_META[tier].color }}>
                  <i /> {tier}
                </span>
              ))}
            </span>
            <span className="tier-updated">BETA FINAL · 11.12.2026</span>
          </div>
        ) : (
          <div className="tier-meta-bar">
            <span>
              <strong>{filtered.length}</strong> {isHero ? 'Eidos' : 'Animas'} listados
              {hasFilters && ' com filtros'}
            </span>
            <span className="tier-meta-legend">
              {TIER_ORDER.map((tier) => (
                <span key={tier} style={{ '--tier-color': TIER_META[tier].color }}>
                  <i /> {tier}
                </span>
              ))}
            </span>
            <span className="tier-updated">BETA FINAL · 07.12.2026</span>
          </div>
        )}

        {isTeams ? (
          <TeamCompositions onOpenDetail={onOpenDetail} />
        ) : filtered.length === 0 ? (
          <div className="tier-empty">
            <Search size={24} />
            <strong>Nenhum resultado</strong>
            <p>Tente outro nome, Aspecto ou Traço.</p>
            <button type="button" className="button button-ghost" onClick={clearFilters}>Limpar filtros</button>
          </div>
        ) : (
          <div className="tier-rows">
            {tiersToShow.map((tier) => {
              const meta = TIER_META[tier];
              const tierUnits = grouped[tier];
              return (
                <div className="tier-row" key={tier} style={{ '--tier-color': meta.color }}>
                  <div className="tier-label-block">
                    <span className="tier-letter">{tier}</span>
                    <span className="tier-label-copy">
                      <strong>{meta.name}</strong>
                      <small>{meta.note}</small>
                    </span>
                    <span className="tier-count">{tierUnits.length}</span>
                  </div>
                  <div className="tier-units">
                    {tierUnits.map((unit) => (
                      <TierUnitCard key={unit.id} unit={unit} kind={isHero ? 'hero' : 'anima'} onOpen={onOpenDetail} />
                    ))}
                    {tierUnits.length === 0 && <span className="tier-row-empty">Nenhuma unidade neste tier.</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="tier-note">
        <span className="tier-note-icon"><Sparkles size={15} /></span>
        <p>
          {isTeams ? (
            <>
              <strong>Como usar:</strong> estas composições são sugestões da comunidade para a beta
              final. O tier considera força e facilidade de montagem, e o guia de cada time explica
              quando ele fica viável. Dados da beta de 2026; podem mudar no lançamento.
            </>
          ) : (
            <>
              <strong>Como ler:</strong> tiers consideram facilidade de encaixe, teto de sinergia, consistência na beta
              e suporte de companheiros. Um Anima B pode ser a peça certa para ativar um breakpoint de Aspecto ou
              completar um vínculo de Eido. Traços são funções implícitas de posicionamento, não sinergias.
              Unidades especiais ficam fora do builder e da Tier List por enquanto.
              Baseado na beta final de 2026; pode mudar no lançamento.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
