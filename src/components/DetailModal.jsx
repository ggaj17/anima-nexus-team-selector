import { ArrowRight, Crosshair, Feather, HeartPulse, Link2, Plus, Shield, Sparkles, Swords, Zap } from 'lucide-react';
import { ANIMAS_BY_ID } from '../data/animas';
import { ASPECTS } from '../data/aspects';
import { HEROES_BY_ID } from '../data/heroes';
import { TRAITS } from '../data/traits';
import { getAnimaStats } from '../lib/team';
import { formatNumber } from '../lib/share';
import { AspectBadge, RarityStars, TierBadge, TraitBadge } from './Badges';
import { CreatureAvatar } from './CreatureAvatar';
import { HeroAvatar } from './HeroAvatar';
import { Modal } from './Modal';

function HeroStatBar({ label, value, color }) {
  return (
    <div className="detail-stat-row">
      <span>{label}</span>
      <span className="detail-stat-track">
        <span style={{ width: `${value}%`, '--bar-color': color }} />
      </span>
      <strong>{value}</strong>
    </div>
  );
}

function DetailHero({ hero, onNavigate }) {
  const aspect = ASPECTS[hero.aspect];
  const companionIds = hero.companionIds?.length ? hero.companionIds : [hero.companionId];
  const companions = companionIds.map((id) => ANIMAS_BY_ID[id]).filter(Boolean);
  const companion = companions[0] || null;

  return (
    <div className="detail-layout">
      <aside className="detail-identity" style={{ '--detail-color': aspect.color, '--detail-color-2': aspect.color2 }}>
        <HeroAvatar hero={hero} className="detail-hero-avatar" />
        <span className="eyebrow">EIDOS · {aspect.name}</span>
        <h3>{hero.name}</h3>
        <p className="detail-title">{hero.title}</p>
        <div className="detail-badges">
          <AspectBadge aspect={hero.aspect} size="sm" />
          <TierBadge tier={hero.tier} size="sm" withLabel />
        </div>
        <RarityStars rarity={hero.rarity} size={12} />
        <div className="detail-role-line">
          <Swords size={13} />
          {hero.role}
        </div>
        {companions.length > 0 && (
          <div className="detail-companions">
            <span className="detail-companions-label">
              {companions.length > 1 ? 'Animas de assinatura' : 'Companheiro de assinatura'}
            </span>
            <div className="detail-companions-list">
              {companions.map((item) => (
                <button
                  type="button"
                  className="detail-companion"
                  key={item.id}
                  onClick={() => onNavigate('anima', item.id)}
                >
                  <CreatureAvatar anima={item} size={companions.length > 1 ? 38 : 48} />
                  <span>
                    <small>{companions.length > 1 ? 'Anima de assinatura' : 'Companheiro de assinatura'}</small>
                    <strong>{item.name}</strong>
                    <em>ver ficha do Anima <ArrowRight size={10} /></em>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      <div className="detail-main">
        <blockquote className="detail-quote">“{hero.quote}”</blockquote>

        <div className="detail-stats">
          <span className="detail-section-label">ATRIBUTOS DO EIDO</span>
          <HeroStatBar label="Dano" value={hero.stats.dano} color={aspect.color} />
          <HeroStatBar label="Controle" value={hero.stats.controle} color={aspect.color} />
          <HeroStatBar label="Utilidade" value={hero.stats.utilidade} color={aspect.color} />
          <HeroStatBar label="Resistência" value={hero.stats.resistencia} color={aspect.color} />
        </div>

        <section className="detail-card skill-card">
          <div className="detail-card-head">
            <span className="detail-card-icon" style={{ '--icon-color': aspect.color }}><Sparkles size={15} /></span>
            <div>
              <small>{hero.skill.type}</small>
              <h4>{hero.skill.name}</h4>
            </div>
          </div>
          <p>{hero.skill.desc}</p>
        </section>

        <section className="detail-card passive-card">
          <div className="detail-card-head">
            <span className="detail-card-icon" style={{ '--icon-color': aspect.color }}><Zap size={15} /></span>
            <div>
              <small>Bônus de Aspecto · {aspect.name}</small>
              <h4>{hero.aspectSkill.name}</h4>
            </div>
          </div>
          <p>{hero.aspectSkill.desc}</p>
        </section>

        <section className="detail-card bond-card">
          <div className="detail-card-head">
            <span className="detail-card-icon"><Link2 size={15} /></span>
            <div>
              <small>Vínculo Nexus</small>
              <h4>{hero.companionSkills?.length ? `${hero.companionSkills.length} Animas de assinatura` : companion?.name || 'Companheiro'}</h4>
            </div>
          </div>
          {hero.companionSkills?.length ? (
            <>
              <div className="detail-companion-skills">
                {hero.companionSkills.map((skill) => {
                  const anima = ANIMAS_BY_ID[skill.animaId];
                  return (
                    <div className="detail-companion-skill" key={skill.animaId}>
                      <div className="detail-companion-skill-head">
                        {anima && <CreatureAvatar anima={anima} size={32} />}
                        <span>
                          <strong>{anima?.name || 'Anima'}</strong>
                          <small>{skill.name}</small>
                        </span>
                      </div>
                      <p>{skill.desc}</p>
                    </div>
                  );
                })}
              </div>
              <p className="detail-bond-summary">{hero.bond}</p>
            </>
          ) : (
            <p>{hero.bond}</p>
          )}
        </section>

        <section className="detail-lore">
          <span className="detail-section-label">ARQUIVO DE LORE</span>
          <p>{hero.lore}</p>
        </section>
      </div>
    </div>
  );
}

function AnimaStat({ label, value, icon: Icon }) {
  return (
    <div className="anima-stat-box">
      {Icon && <Icon size={13} />}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function DetailAnima({ anima, onNavigate }) {
  const aspect = ASPECTS[anima.aspect];
  const trait = TRAITS[anima.trait];
  const stats = getAnimaStats(anima);
  const owner = anima.companionOf ? HEROES_BY_ID[anima.companionOf] : null;
  const positionLabel =
    trait.position === 'front' ? 'Vanguarda' : trait.position === 'back' ? 'Retaguarda' : 'Flexível';

  return (
    <div className="detail-layout">
      <aside className="detail-identity" style={{ '--detail-color': aspect.color, '--detail-color-2': aspect.color2 }}>
        <CreatureAvatar anima={anima} className="detail-anima-avatar" />
        <span className="eyebrow">ANIMA · {aspect.name}</span>
        <h3>{anima.name}</h3>
        <p className="detail-title">{trait.role}</p>
        <div className="detail-badges">
          <AspectBadge aspect={anima.aspect} size="sm" />
          <TraitBadge trait={anima.trait} size="sm" />
          <TierBadge tier={anima.tier} size="sm" withLabel />
          {anima.special && <span className="special-badge">Especial · fora do builder</span>}
        </div>
        <RarityStars rarity={anima.rarity} size={12} />
        <div className="detail-role-line">
          <Shield size={13} />
          Custo {anima.rarity} · {trait.name}
        </div>
        {owner && (
          <button type="button" className="detail-companion" onClick={() => onNavigate('hero', owner.id)}>
            <HeroAvatar hero={owner} size={48} />
            <span>
              <small>Companheiro de Eidos</small>
              <strong>{owner.name}</strong>
              <em>ver ficha do Eido <ArrowRight size={10} /></em>
            </span>
          </button>
        )}
      </aside>

      <div className="detail-main">
        <div className="anima-stat-grid">
          <AnimaStat label="Vida" value={formatNumber(stats.hp)} icon={HeartPulse} />
          <AnimaStat label="Ataque" value={stats.atk} icon={Swords} />
          <AnimaStat label="Armadura" value={stats.armor} icon={Shield} />
          <AnimaStat label="Resist. Mágica" value={stats.mr} icon={Sparkles} />
          <AnimaStat label="Vel. Ataque" value={stats.as} icon={Feather} />
          <AnimaStat label="Alcance" value={stats.range} icon={Crosshair} />
          <AnimaStat label="Energia" value={stats.mana} icon={Zap} />
          <AnimaStat label="Custo" value={stats.cost} icon={Sparkles} />
        </div>

        <section className="detail-card skill-card">
          <div className="detail-card-head">
            <span className="detail-card-icon" style={{ '--icon-color': aspect.color }}><Sparkles size={15} /></span>
            <div>
              <small>Habilidade de combate</small>
              <h4>{anima.ability.name}</h4>
            </div>
          </div>
          <p>{anima.ability.desc}</p>
        </section>

        <div className="detail-synergy-grid">
          <section className="detail-mini-card" style={{ '--mini-color': aspect.color }}>
            <span className="detail-mini-label"><AspectBadge aspect={anima.aspect} size="sm" /> Sinergia de Aspecto</span>
            <h4>{aspect.tiers[0].name}</h4>
            <p>{aspect.tiers[0].desc}</p>
            <span className="detail-mini-footer">Ativa com {aspect.tiers[0].count} Animas</span>
          </section>
          <section className="detail-mini-card is-implicit" style={{ '--mini-color': trait.color }}>
            <span className="detail-mini-label"><TraitBadge trait={anima.trait} size="sm" /> Traço implícito</span>
            <h4>{trait.name} · {positionLabel}</h4>
            <p>{trait.desc}</p>
            <span className="detail-mini-footer">Define posição e comportamento · não gera sinergia</span>
          </section>
        </div>

        <section className="detail-lore">
          <span className="detail-section-label">ARQUIVO DE LORE</span>
          <p>{anima.lore}</p>
        </section>
      </div>
    </div>
  );
}

export function DetailModal({ detail, onClose, onNavigate, onUse }) {
  const isHero = detail?.type === 'hero';
  const hero = isHero ? HEROES_BY_ID[detail.id] : null;
  const anima = detail?.type === 'anima' ? ANIMAS_BY_ID[detail.id] : null;
  const unit = hero || anima;
  if (!unit) return null;

  return (
    <Modal
      open
      onClose={onClose}
      kicker={isHero ? 'ARQUIVO NEXUS // EIDOS' : 'ARQUIVO NEXUS // ANIMAS'}
      title={isHero ? 'Ficha de Eido' : 'Ficha de Anima'}
      size="xl"
      className="detail-modal"
      footer={
        <>
          <span className="modal-footer-note">
            <Link2 size={13} /> {isHero ? 'Eido jogável' : 'Anima colecionável'} · beta final
          </span>
          <div className="modal-footer-actions">
            <button type="button" className="button button-ghost" onClick={onClose}>Fechar</button>
            <button type="button" className="button button-primary" onClick={() => onUse(detail.type, detail.id)}>
              <Plus size={15} />
              Levar para o builder
            </button>
          </div>
        </>
      }
    >
      {hero ? <DetailHero hero={hero} onNavigate={onNavigate} /> : <DetailAnima anima={anima} onNavigate={onNavigate} />}
    </Modal>
  );
}
