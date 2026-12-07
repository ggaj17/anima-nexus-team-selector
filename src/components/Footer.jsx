import { NexusGlyph } from './Icons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="footer-mark"><NexusGlyph size={20} /></span>
        <span>
          <strong>NEXUS FORGE</strong>
          <small>Team builder de fã para Honkai: Nexus Anima</small>
        </span>
      </div>
      <p className="footer-disclaimer">
        Projeto de fã, sem vínculo com a HoYoverse. Dados baseados na beta final de 2026; números de kits,
        tiers e bônus são uma leitura editorial para facilitar a montagem de times. Artes oficiais © HoYoverse,
        usadas apenas para identificação. Personagens, Animas e marcas pertencem à HoYoverse / miHoYo.
      </p>
    </footer>
  );
}
