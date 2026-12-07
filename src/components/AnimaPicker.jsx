import { useMemo, useState } from 'react';
import { Check, Search, Sparkles, Users, X } from 'lucide-react';
import { ANIMAS, ANIMAS_BY_ID } from '../data/animas';
import { ASPECTS, ASPECT_LIST } from '../data/aspects';
import { TRAITS, TRAIT_LIST } from '../data/traits';
import { TIER_ORDER, getAnimaStats } from '../lib/team';
import { formatNumber } from '../lib/share';
import { AspectBadge, RarityStars, TierBadge, TraitBadge } from './Badges';
import { CreatureAvatar } from './CreatureAvatar';
import { AspectIcon, TraitIcon } from './Icons';
import { Modal } from './Modal';

export function AnimaPicker({ open, slot, boardIds, onClose, onSelect }) {
  const currentId = slot !== null ? boardIds[slot] : null;
  const [search, setSearch] = useState('');
  const [aspectFilter, setAspectFilter] = useState('all');
  const [traitFilter, setTraitFilter] = useState('all');
  const [previewId, setPreviewId] = useState(currentId || ANIMAS[0].id);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return ANIMAS.filter((anima) => {
      if (anima.special) return false;
      const matchesAspect = aspectFilter === 'all' || anima.aspect === aspectFilter;
      const matchesTrait = traitFilter === 'all' || anima.trait === traitFilter;
      const haystack = `${anima.name} ${anima.nameEn || ''} ${anima.ability.name} ${anima.ability.desc} ${anima.lore} ${ASPECTS[anima.aspect].name} ${TRAITS[anima.trait].name}`.toLowerCase();
      return matchesAspect && matchesTrait && (!term || haystack.includes(term));
    }).sort(
      (a, b) =>
        b.rarity - a.rarity ||
        TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier) ||
        a.name.localeCompare(b.name),
    );
  }, [search, aspectFilter, traitFilter]);

  const activePreviewId = filtered.some((anima) => anima.id === previewId) ? previewId : filtered[0]?.id || null;
  const preview = activePreviewId ? ANIMAS_BY_ID[activePreviewId] : null;
  const stats = preview ? getAnimaStats(preview) : null;
  const aspectData = preview ? ASPECTS[preview.aspect] : null;
  const traitData = preview ? TRAITS[preview.trait] : null;
  const positionLabel = traitData
    ? traitData.position === 'front'
      ? 'Vanguarda'
      : traitData.position === 'back'
        ? 'Retaguarda'
        : 'Flexível'
    : '';
  const selectedElsewhere = activePreviewId ? boardIds.some((id, index) => id === activePreviewId && index !== slot) : false;
  const hasFilters = search || aspectFilter !== 'all' || traitFilter !== 'all';

  const clearFilters = () => {
    setSearch('');
    setAspectFilter('all');
    setTraitFilter('all');
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      kicker={`SLOT 0${(slot ?? 0) + 1} // CAMPO DE NEXUS`}
      title="Convocar Anima"
      size="xl"
      className="picker-modal anima-picker-modal"
      footer={
        <>
          <span className="modal-footer-note">
            <Users size={13} /> {boardIds.filter(Boolean).length}/8 Animas em campo
          </span>
          <div className="modal-footer-actions">
            <button type="button" className="button button-ghost" onClick={onClose}>
              Cancelar
            </button>
            <button
              type="button"
              className="button button-primary"
              onClick={() => preview && onSelect(preview.id)}
              disabled={!preview}
            >
              <Check size={15} />
              {currentId === activePreviewId ? 'Manter Anima' : 'Convocar Anima'}
            </button>
          </div>
        </>
      }
    >
      <div className="picker-layout anima-picker-layout">
        <div className="picker-browser">
          <div className="picker-filter-bar anima-filters">
            <label className="search-field">
              <Search size={15} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar Anima, habilidade ou lore..."
                aria-label="Buscar Anima"
              />
              {search && (
                <button type="button" className="search-clear" onClick={() => setSearch('')} aria-label="Limpar busca">
                  <X size={13} />
                </button>
              )}
            </label>
            <select
              value={aspectFilter}
              onChange={(event) => setAspectFilter(event.target.value)}
              aria-label="Filtrar por Aspecto"
            >
              <option value="all">Aspecto: todos</option>
              {ASPECT_LIST.map((aspect) => (
                <option key={aspect.id} value={aspect.id}>{aspect.name}</option>
              ))}
            </select>
            <select
              value={traitFilter}
              onChange={(event) => setTraitFilter(event.target.value)}
              aria-label="Filtrar por Traço"
            >
              <option value="all">Traço: todos</option>
              {TRAIT_LIST.map((trait) => (
                <option key={trait.id} value={trait.id}>{trait.name}</option>
              ))}
            </select>
          </div>

          <div className="picker-list-head">
            <span>{filtered.length} Animas</span>
            {hasFilters && (
              <button type="button" className="text-button" onClick={clearFilters}>
                Limpar filtros
              </button>
            )}
            {!hasFilters && <span>{ANIMAS.filter((anima) => !anima.special).length} jogáveis · 1 especial</span>}
          </div>

          <div className="anima-picker-grid picker-scroll">
            {filtered.map((anima) => {
              const inTeam = boardIds.includes(anima.id) && anima.id !== currentId;
              return (
                <button
                  type="button"
                  key={anima.id}
                  className={`anima-picker-card ${activePreviewId === anima.id ? 'is-selected' : ''}`}
                  style={{ '--unit-color': ASPECTS[anima.aspect].color }}
                  onClick={() => setPreviewId(anima.id)}
                >
                  <CreatureAvatar anima={anima} className="picker-avatar anima-picker-avatar" />
                  <span className="anima-picker-copy">
                    <span className="anima-picker-name-row">
                      <strong>{anima.name}</strong>
                      <TierBadge tier={anima.tier} size="sm" />
                    </span>
                    <span className="anima-picker-tags">
                      <span className="mini-aspect" style={{ color: ASPECTS[anima.aspect].color }}>
                        <AspectIcon aspect={anima.aspect} size={10} />
                        {ASPECTS[anima.aspect].name}
                      </span>
                      <span className="mini-trait">{TRAITS[anima.trait].name}</span>
                    </span>
                  </span>
                  {inTeam && <span className="in-team-dot" title="Já está em campo" />}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="picker-empty picker-empty-grid">
                <Search size={20} />
                <strong>Nenhum Anima encontrado</strong>
                <p>Ajuste os filtros ou limpe a busca.</p>
                <button type="button" className="button button-ghost" onClick={clearFilters}>Limpar filtros</button>
              </div>
            )}
          </div>
        </div>

        {preview ? (
          <div className="picker-preview anima-preview">
            <div className="preview-identity anima-identity">
              <CreatureAvatar anima={preview} className="preview-anima-avatar" />
              <div className="preview-identity-copy">
                <span className="eyebrow">ANIMA · {aspectData.name}</span>
                <h3>{preview.name}</h3>
                <div className="preview-badges">
                  <AspectBadge aspect={preview.aspect} size="sm" />
                  <TraitBadge trait={preview.trait} size="sm" />
                  <TierBadge tier={preview.tier} size="sm" withLabel />
                </div>
                <RarityStars rarity={preview.rarity} size={11} />
              </div>
            </div>

            <div className="anima-stat-strip">
              <span><small>VIDA</small><strong>{formatNumber(stats.hp)}</strong></span>
              <span><small>ATAQUE</small><strong>{stats.atk}</strong></span>
              <span><small>ARMADURA</small><strong>{stats.armor}</strong></span>
              <span><small>ALCANCE</small><strong>{stats.range}</strong></span>
            </div>

            <div className="preview-skill-card anima-ability-card">
              <div className="preview-card-head">
                <span className="preview-skill-icon"><Sparkles size={14} /></span>
                <span>
                  <small>Habilidade de combate</small>
                  <strong>{preview.ability.name}</strong>
                </span>
              </div>
              <p>{preview.ability.desc}</p>
            </div>

            <div className="preview-synergy-row">
              <div className="preview-synergy-block" style={{ '--mini-color': aspectData.color }}>
                <span><AspectIcon aspect={preview.aspect} size={13} /> {aspectData.name}</span>
                <p>{aspectData.tiers[0].desc}</p>
              </div>
              <div className="preview-synergy-block" style={{ '--mini-color': traitData.color }}>
                <span><TraitIcon trait={preview.trait} size={13} /> {traitData.name} · {positionLabel} <em>implícito</em></span>
                <p>{traitData.desc}</p>
              </div>
            </div>

            <p className="preview-lore">{preview.lore}</p>

            {preview.companionOf && (
              <span className="companion-ownership">
                <Sparkles size={12} /> Companheiro exclusivo de um Eido
              </span>
            )}
            {selectedElsewhere && (
              <p className="preview-warning">Este Anima já está em outro slot. Ao convocar, ele será movido para este espaço.</p>
            )}
          </div>
        ) : (
          <div className="picker-preview picker-empty">
            <Search size={22} />
            <strong>Selecione um Anima</strong>
            <p>Veja habilidade, atributos, Aspecto e Traço.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
