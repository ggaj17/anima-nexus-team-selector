import { useMemo, useState } from 'react';
import { Check, Link2, Search, Sparkles, Users, X } from 'lucide-react';
import { ANIMAS_BY_ID } from '../data/animas';
import { ASPECTS } from '../data/aspects';
import { ASPECT_LIST } from '../data/aspects';
import { HEROES, HEROES_BY_ID } from '../data/heroes';
import { AspectBadge, RarityStars, TierBadge } from './Badges';
import { CreatureAvatar } from './CreatureAvatar';
import { HeroAvatar } from './HeroAvatar';
import { Modal } from './Modal';

export function HeroPicker({ open, slot, heroIds, onClose, onSelect }) {
  const currentId = slot !== null ? heroIds[slot] : null;
  const [search, setSearch] = useState('');
  const [aspectFilter, setAspectFilter] = useState('all');
  const [previewId, setPreviewId] = useState(currentId || HEROES[0].id);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return HEROES.filter((hero) => {
      const matchesAspect = aspectFilter === 'all' || hero.aspect === aspectFilter;
      const haystack = `${hero.name} ${hero.title} ${hero.role} ${ASPECTS[hero.aspect].name}`.toLowerCase();
      return matchesAspect && (!term || haystack.includes(term));
    }).sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name));
  }, [search, aspectFilter]);

  const activePreviewId = filtered.some((hero) => hero.id === previewId) ? previewId : filtered[0]?.id || null;
  const preview = activePreviewId ? HEROES_BY_ID[activePreviewId] : null;
  const companions = preview
    ? (preview.companionIds?.length ? preview.companionIds : [preview.companionId])
      .map((id) => ANIMAS_BY_ID[id])
      .filter(Boolean)
    : [];
  const selectedElsewhere = activePreviewId ? heroIds.some((id, index) => id === activePreviewId && index !== slot) : false;

  return (
    <Modal
      open={open}
      onClose={onClose}
      kicker={`SLOT 0${(slot ?? 0) + 1} // RESSONÂNCIA`}
      title="Convocar Eidos"
      size="xl"
      className="picker-modal"
      footer={
        <>
          <span className="modal-footer-note">
            <Users size={13} /> {heroIds.filter(Boolean).length}/3 Eidos convocados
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
              {currentId === activePreviewId ? 'Manter Eido' : 'Convocar Eido'}
            </button>
          </div>
        </>
      }
    >
      <div className="picker-layout hero-picker-layout">
        <div className="picker-browser">
          <div className="picker-filter-bar">
            <label className="search-field">
              <Search size={15} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar Eido, título ou função..."
                aria-label="Buscar Eido"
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
              aria-label="Filtrar Eidos por Aspecto"
            >
              <option value="all">Todos os Aspectos</option>
              {ASPECT_LIST.map((aspect) => (
                <option value={aspect.id} key={aspect.id}>{aspect.name}</option>
              ))}
            </select>
          </div>

          <div className="picker-list-head">
            <span>{filtered.length} Eidos</span>
            <span>Assinatura de Aspecto</span>
          </div>

          <div className="hero-picker-list picker-scroll">
            {filtered.map((hero) => {
              const inTeam = heroIds.includes(hero.id) && hero.id !== currentId;
              return (
                <button
                  type="button"
                  key={hero.id}
                  className={`hero-picker-card ${activePreviewId === hero.id ? 'is-selected' : ''}`}
                  style={{ '--aspect-color': ASPECTS[hero.aspect].color }}
                  onClick={() => setPreviewId(hero.id)}
                >
                  <HeroAvatar hero={hero} className="picker-avatar" />
                  <span className="hero-picker-copy">
                    <span className="hero-picker-name-row">
                      <strong>{hero.name}</strong>
                      <TierBadge tier={hero.tier} size="sm" />
                    </span>
                    <span className="hero-picker-title">{hero.title}</span>
                    <span className="hero-picker-tags">
                      <AspectBadge aspect={hero.aspect} size="sm" />
                      <span>{hero.role}</span>
                    </span>
                  </span>
                  {inTeam && <span className="in-team-badge">no time</span>}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="picker-empty">
                <Search size={20} />
                <strong>Nenhum Eido encontrado</strong>
                <p>Ajuste a busca ou o filtro de Aspecto.</p>
              </div>
            )}
          </div>
        </div>

        {preview ? (
          <div className="picker-preview hero-preview">
            <div className="preview-identity">
              <HeroAvatar hero={preview} className="preview-hero-avatar" />
              <div className="preview-identity-copy">
                <span className="eyebrow">EIDOS · {ASPECTS[preview.aspect].name}</span>
                <h3>{preview.name}</h3>
                <p>{preview.title}</p>
                <div className="preview-badges">
                  <AspectBadge aspect={preview.aspect} size="sm" />
                  <TierBadge tier={preview.tier} size="sm" withLabel />
                  <RarityStars rarity={preview.rarity} size={10} />
                </div>
              </div>
            </div>

            <p className="preview-quote">“{preview.quote}”</p>

            <div className="preview-stat-inline">
              <span><small>DANO</small><strong>{preview.stats.dano}</strong></span>
              <span><small>CONTROLE</small><strong>{preview.stats.controle}</strong></span>
              <span><small>UTILIDADE</small><strong>{preview.stats.utilidade}</strong></span>
              <span><small>RESIST.</small><strong>{preview.stats.resistencia}</strong></span>
            </div>

            <div className="preview-skill-card">
              <div className="preview-card-head">
                <span className="preview-skill-icon"><Sparkles size={14} /></span>
                <span>
                  <small>{preview.skill.type}</small>
                  <strong>{preview.skill.name}</strong>
                </span>
              </div>
              <p>{preview.skill.desc}</p>
            </div>

            <div className="preview-skill-card is-passive">
              <div className="preview-card-head">
                <span className="preview-skill-icon"><Users size={14} /></span>
                <span>
                  <small>Bônus de Aspecto</small>
                  <strong>{preview.aspectSkill.name}</strong>
                </span>
              </div>
              <p>{preview.aspectSkill.desc}</p>
            </div>

            {companions.length > 0 && (
              <div className="preview-companion">
                <span className="preview-companion-avatars">
                  {companions.map((item) => (
                    <CreatureAvatar
                      key={item.id}
                      anima={item}
                      size={companions.length > 1 ? 34 : 42}
                    />
                  ))}
                </span>
                <span>
                  <small>{companions.length > 1 ? 'Animas de assinatura' : 'Companheiro de assinatura'}</small>
                  <strong>{companions.map((item) => item.name).join(' · ')}</strong>
                  <em>
                    {companions.length > 1
                      ? 'Vínculos do protagonista'
                      : companions[0].companionOf === preview.id ? 'Vínculo Nexus exclusivo' : 'Anima companheiro'}
                  </em>
                </span>
              </div>
            )}

            <div className="preview-bond-note">
              <span className="preview-bond-icon"><Link2 size={13} /></span>
              <span>
                <small>Bônus de vínculo</small>
                <p>{preview.bond}</p>
              </span>
            </div>

            {selectedElsewhere && (
              <p className="preview-warning">Este Eido já ocupa outro slot. Ao convocar, ele será movido para este espaço.</p>
            )}
          </div>
        ) : (
          <div className="picker-preview picker-empty">
            <Search size={22} />
            <strong>Selecione um Eido</strong>
            <p>Veja habilidades, bônus de Aspecto e companheiro.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
