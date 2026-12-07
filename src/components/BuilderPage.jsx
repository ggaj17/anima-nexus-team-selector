import { Check, RotateCcw, Share2, Sparkles, Wand2 } from 'lucide-react';
import { Board } from './Board';
import { EidosPanel } from './EidosPanel';
import { SynergyPanel } from './SynergyPanel';
import { TeamReadout } from './TeamReadout';

export function BuilderPage({
  heroIds,
  boardIds,
  report,
  isPreset,
  onOpenHeroPicker,
  onRemoveHero,
  onOpenAnimaPicker,
  onRemoveAnima,
  onMoveAnima,
  onOpenDetail,
  onLoadDemo,
  onClear,
  onShare,
}) {
  const heroesFilled = heroIds.filter(Boolean).length;
  const unitsFilled = boardIds.filter(Boolean).length;

  return (
    <div className="builder-page">
      <section className="builder-hero">
        <div className="builder-hero-copy">
          <h1>
            Monte o seu <span className="gradient-text">Nexus.</span>
          </h1>
          <div className="builder-actions">
            <button type="button" className="button button-primary" onClick={onShare}>
              <Share2 size={15} />
              Compartilhar time
            </button>
            <button type="button" className="button button-ghost" onClick={onLoadDemo}>
              <Wand2 size={15} />
              Composição exemplo
            </button>
            <button type="button" className="button button-quiet" onClick={onClear}>
              <RotateCcw size={14} />
              Limpar
            </button>
          </div>
        </div>

        <div className="builder-steps" aria-label="Progresso da composição">
          <div className={`build-step ${heroesFilled === 3 ? 'is-done' : ''}`}>
            <span className="build-step-number">{heroesFilled === 3 ? <Check size={14} /> : '01'}</span>
            <span>
              <strong>Eidos</strong>
              <small>{heroesFilled}/3 convocados</small>
            </span>
          </div>
          <span className="build-step-connector" />
          <div className={`build-step ${unitsFilled === 8 ? 'is-done' : ''}`}>
            <span className="build-step-number">{unitsFilled === 8 ? <Check size={14} /> : '02'}</span>
            <span>
              <strong>Animas</strong>
              <small>{unitsFilled}/8 em campo</small>
            </span>
          </div>
          <span className="build-step-connector" />
          <div className={`build-step build-step-final ${report.complete ? 'is-done' : ''}`}>
            <span className="build-step-number">
              {report.complete ? <Sparkles size={14} /> : '03'}
            </span>
            <span>
              <strong>Nexus</strong>
              <small>{report.complete ? `poder ${report.power}` : 'incompleto'}</small>
            </span>
          </div>
        </div>
      </section>

      <div className="builder-grid">
        <EidosPanel
          heroIds={heroIds}
          report={report}
          isPreset={isPreset}
          onOpenPicker={onOpenHeroPicker}
          onRemove={onRemoveHero}
          onOpenDetail={onOpenDetail}
        />

        <div className="center-stage">
          <Board
            boardIds={boardIds}
            report={report}
            isPreset={isPreset}
            onOpenPicker={onOpenAnimaPicker}
            onRemove={onRemoveAnima}
            onOpenDetail={onOpenDetail}
            onMove={onMoveAnima}
          />
          <TeamReadout report={report} />
        </div>

        <SynergyPanel report={report} />
      </div>

      <div className="builder-tipbar">
        <span className="tipbar-mark"><Sparkles size={13} /></span>
        <p>
          <strong>Dica de Nexus:</strong> vínculos de Eido valem mais que uma sinergia incompleta. Se um companheiro
          estiver em campo, o Eido ganha um efeito exclusivo — os nomes dos companheiros aparecem nas fichas.
        </p>
      </div>
    </div>
  );
}
