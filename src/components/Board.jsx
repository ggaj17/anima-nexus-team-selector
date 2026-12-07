import { useState } from 'react';
import { AlertTriangle, ArrowUpDown, Feather, Link2, Plus, Shield, Sparkles, X } from 'lucide-react';
import { ANIMAS_BY_ID } from '../data/animas';
import { ASPECTS } from '../data/aspects';
import { TRAITS } from '../data/traits';
import { AspectIcon } from './Icons';
import { CreatureAvatar } from './CreatureAvatar';
import { RarityStars } from './Badges';

function UnitTile({ anima, index, linkActive, onOpenDetail, onRemove, onDragStart, onDragEnd, isDragging }) {
  const aspect = ASPECTS[anima.aspect];
  const trait = TRAITS[anima.trait];
  const row = index < 4 ? 'front' : 'back';
  const mispositioned = trait.position !== 'flex' && trait.position !== row;

  return (
    <>
      <div
        className={`board-slot filled ${isDragging ? 'is-dragging' : ''}`}
        style={{ '--unit-color': aspect.color, '--unit-color-2': aspect.color2 }}
        draggable
        onDragStart={(event) => onDragStart(event, index)}
        onDragEnd={onDragEnd}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => event.preventDefault()}
      >
        <span className="slot-ordinal">0{index + 1}</span>
        {linkActive && (
          <span className="slot-link" title="Vínculo Nexus ativo">
            <Link2 size={10} />
          </span>
        )}
        {mispositioned && (
          <span className="slot-warning" title={`Posição ideal: ${trait.position === 'front' ? 'vanguarda' : 'retaguarda'}`}>
            <AlertTriangle size={10} />
          </span>
        )}
        <button
          type="button"
          className="slot-content"
          onClick={() => onOpenDetail('anima', anima.id)}
          aria-label={`Ver detalhes de ${anima.name}`}
        >
          <span className="slot-avatar-wrap">
            <CreatureAvatar anima={anima} className="slot-avatar" />
          </span>
          <span className="slot-name">{anima.name}</span>
          <span className="slot-meta">
            <AspectIcon aspect={anima.aspect} size={10} />
            <span>{aspect.name}</span>
          </span>
          <RarityStars rarity={anima.rarity} size={7} className="slot-stars" />
          <span className="slot-trait">{trait.name}</span>
        </button>
      </div>
      <button
        type="button"
        className="slot-remove"
        onClick={() => onRemove(index)}
        aria-label={`Remover ${anima.name} do campo`}
        title="Remover Anima"
      >
        <X size={14} />
      </button>
    </>
  );
}

function EmptySlot({ index, onOpenPicker }) {
  return (
    <button type="button" className="board-slot empty" onClick={() => onOpenPicker(index)}>
      <span className="empty-slot-plus">
        <Plus size={16} />
      </span>
      <span className="empty-slot-label">SLOT 0{index + 1}</span>
      <span className="empty-slot-hint">convocar</span>
    </button>
  );
}

export function Board({ boardIds, report, isPreset, onOpenPicker, onRemove, onOpenDetail, onMove }) {
  const [dragging, setDragging] = useState(null);
  const filled = boardIds.filter(Boolean).length;

  const handleDragStart = (event, index) => {
    setDragging(index);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(index));
  };

  const handleDrop = (event, targetIndex) => {
    event.preventDefault();
    const from = event.dataTransfer.getData('text/plain');
    const sourceIndex = from !== '' ? Number(from) : dragging;
    setDragging(null);
    if (Number.isInteger(sourceIndex) && sourceIndex !== targetIndex) {
      onMove(sourceIndex, targetIndex);
    }
  };

  const handleDragEnd = () => setDragging(null);

  const renderRow = (startIndex) =>
    boardIds.slice(startIndex, startIndex + 4).map((animaId, offset) => {
      const index = startIndex + offset;
      if (!animaId) {
        return (
          <div
            key={`empty-${index}`}
            className="slot-drop-zone"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, index)}
          >
            <EmptySlot index={index} onOpenPicker={onOpenPicker} />
          </div>
        );
      }
      const anima = ANIMAS_BY_ID[animaId];
      const linkActive = report.heroLinks.some((link) => link.anima.id === anima.id);
      return (
        <div
          key={anima.id}
          className="slot-drop-zone"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => handleDrop(event, index)}
        >
          <UnitTile
            anima={anima}
            index={index}
            linkActive={linkActive}
            onOpenDetail={onOpenDetail}
            onRemove={onRemove}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            isDragging={dragging === index}
          />
        </div>
      );
    });

  return (
    <section className="board-panel">
      <div className="panel-heading board-heading">
        <div className="panel-heading-title">
          <span className="panel-icon">
            <Sparkles size={17} />
          </span>
          <div>
            <span className="eyebrow">CAMPO DE NEXUS</span>
            <h2>Formação</h2>
          </div>
        </div>
        <div className="board-heading-right">
          {isPreset && <span className="preset-chip">EXEMPLO</span>}
          <span className={`status-chip ${report.complete ? 'is-ready' : ''}`}>
            <span className="status-dot" />
            {report.complete ? 'NEXUS ESTÁVEL' : 'INCOMPLETO'}
          </span>
          <span className="panel-counter">
            <strong>{filled}</strong>
            <span>/8</span>
          </span>
        </div>
      </div>

      <div className="board-stage">
        <span className="board-aura board-aura-a" aria-hidden="true" />
        <span className="board-aura board-aura-b" aria-hidden="true" />
        <div className="board-runes" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="board-row-heading">
          <span className="row-rule" />
          <span className="row-label">
            <Shield size={12} />
            VANGUARDA
          </span>
          <span className="row-sub">linha de frente</span>
          <span className="row-rule" />
        </div>
        <div className="board-row">{renderRow(0)}</div>

        <div className="board-midline" aria-hidden="true">
          <span />
          <span className="midline-gem" />
          <span />
        </div>

        <div className="board-row-heading">
          <span className="row-rule" />
          <span className="row-label">
            <Feather size={12} />
            RETAGUARDA
          </span>
          <span className="row-sub">suporte e alcance</span>
          <span className="row-rule" />
        </div>
        <div className="board-row">{renderRow(4)}</div>

        <div className="board-hint">
          <ArrowUpDown size={12} />
          Arraste para trocar posições · clique para ver a ficha
        </div>
      </div>
    </section>
  );
}
