import { Activity, AlertTriangle, CheckCircle2, Coins, HeartPulse, Link2, Shield, Sparkles, Swords, Users } from 'lucide-react';
import { formatNumber } from '../lib/share';

const powerLabel = (power, complete) => {
  if (!complete) return 'Em formação';
  if (power >= 90) return 'Nexus pleno';
  if (power >= 78) return 'Composição forte';
  if (power >= 60) return 'Promissora';
  return 'Precisa de ajustes';
};

export function TeamReadout({ report }) {
  const warningItems = report.warnings.slice(0, 3);
  const damageTotal = Math.max(1, report.physical + report.magic + report.support);

  return (
    <section className="team-readout panel">
      <div className="readout-power">
        <div className="power-ring" style={{ '--power': report.power }}>
          <div className="power-ring-inner">
            <strong>{report.power}</strong>
            <span>PODER</span>
          </div>
        </div>
        <div className="power-copy">
          <span className="eyebrow">LEITURA DO NEXUS</span>
          <h3>{powerLabel(report.power, report.complete)}</h3>
          <p>
            {report.complete
              ? 'Os 3 Eidos e 8 Animas estão conectados. Ajuste posições e sinergias para subir o poder.'
              : 'Complete os 3 Eidos e os 8 Animas para estabilizar a formação.'}
          </p>
        </div>
      </div>

      <div className="readout-divider" />

      <div className="readout-section readout-metrics">
        <span className="readout-label">ATRIBUTOS DO TIME</span>
        <div className="metric-grid">
          <div className="metric-card">
            <HeartPulse size={15} />
            <span>VIDA</span>
            <strong>{formatNumber(report.totalHp)}</strong>
          </div>
          <div className="metric-card">
            <Swords size={15} />
            <span>ATAQUE</span>
            <strong>{formatNumber(Math.round(report.totalAtk))}</strong>
          </div>
          <div className="metric-card">
            <Shield size={15} />
            <span>DEFESA MÉD.</span>
            <strong>{report.avgArmor}</strong>
          </div>
          <div className="metric-card">
            <Coins size={15} />
            <span>CUSTO</span>
            <strong>{report.totalCost}</strong>
          </div>
        </div>
      </div>

      <div className="readout-divider" />

      <div className="readout-section readout-balance">
        <span className="readout-label">COMPOSIÇÃO</span>
        <div className="balance-bar" aria-hidden="true">
          <span className="balance-front" style={{ width: `${(report.front / 8) * 100}%` }} />
          <span className="balance-flex" style={{ width: `${(report.flex / 8) * 100}%` }} />
          <span className="balance-back" style={{ width: `${(report.back / 8) * 100}%` }} />
        </div>
        <div className="balance-legend">
          <span><i className="dot-front" /> Frente {report.front}</span>
          <span><i className="dot-flex" /> Flex {report.flex}</span>
          <span><i className="dot-back" /> Atrás {report.back}</span>
        </div>
        <div className="damage-mix">
          <span><Swords size={11} /> Físico {Math.round((report.physical / damageTotal) * 100)}%</span>
          <span><Activity size={11} /> Mágico {Math.round((report.magic / damageTotal) * 100)}%</span>
          <span><Users size={11} /> Suporte {Math.round((report.support / damageTotal) * 100)}%</span>
        </div>
      </div>

      <div className="readout-divider" />

      <div className="readout-section readout-status">
        <span className="readout-label">
          STATUS <span className="label-extra">{report.activeSynergies} Aspectos ativos</span>
        </span>
        {warningItems.length > 0 ? (
          <div className="warning-list">
            {warningItems.map((warning, index) => (
              <div className={`warning-item warning-${warning.type}`} key={`${warning.text}-${index}`}>
                <AlertTriangle size={13} />
                <span>{warning.text}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="warning-item warning-success">
            <CheckCircle2 size={13} />
            <span>Time completo e estável. Nenhum alerta crítico.</span>
          </div>
        )}
        <div className="bond-summary">
          <span className="bond-summary-icon"><Link2 size={13} /></span>
          <span>
            <strong>{report.heroLinks.length}/3</strong> vínculos Nexus
          </span>
          <span className="bond-summary-sep" />
          <span className="bond-summary-icon"><Sparkles size={13} /></span>
          <span>
            <strong>{report.resonances.length}/3</strong> ecos de Eidos
          </span>
        </div>
      </div>
    </section>
  );
}
