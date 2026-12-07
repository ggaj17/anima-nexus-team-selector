import { Crown, LayoutGrid, Orbit, Share2, Sparkles } from 'lucide-react';
import { NexusGlyph } from './Icons';

export function Header({ page, onPageChange, onShare, complete }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <button type="button" className="brand" onClick={() => onPageChange('builder')} aria-label="Ir para o team builder">
          <span className="brand-mark">
            <NexusGlyph size={29} />
          </span>
          <span className="brand-copy">
            <span className="brand-kicker">HONKAI: NEXUS ANIMA</span>
            <span className="brand-name">NEXUS <em>FORGE</em></span>
          </span>
        </button>

        <nav className="main-nav" aria-label="Navegação principal">
          <button
            type="button"
            className={`nav-link ${page === 'builder' ? 'is-active' : ''}`}
            onClick={() => onPageChange('builder')}
            aria-current={page === 'builder' ? 'page' : undefined}
          >
            <LayoutGrid size={15} />
            <span>Bancada</span>
          </button>
          <button
            type="button"
            className={`nav-link ${page === 'tiers' ? 'is-active' : ''}`}
            onClick={() => onPageChange('tiers')}
            aria-current={page === 'tiers' ? 'page' : undefined}
          >
            <Crown size={15} />
            <span>Tier List</span>
          </button>
          <button
            type="button"
            className={`nav-link ${page === 'synergies' ? 'is-active' : ''}`}
            onClick={() => onPageChange('synergies')}
            aria-current={page === 'synergies' ? 'page' : undefined}
          >
            <Orbit size={15} />
            <span>Sinergias</span>
          </button>
        </nav>

        <div className="header-actions">
          <span className="beta-pill" title="Conteúdo baseado na beta final de 2026">
            <span className="live-dot" />
            BETA FINAL
          </span>
          <button type="button" className="button button-ghost share-button" onClick={onShare}>
            <Share2 size={15} />
            <span>Compartilhar</span>
            {complete && <Sparkles size={13} className="share-spark" />}
          </button>
        </div>
      </div>
    </header>
  );
}
