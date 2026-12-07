import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export function Modal({ open, onClose, kicker, title, size = 'lg', children, footer, className = '' }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label={title || kicker}>
      <button type="button" className="modal-backdrop" onClick={onClose} aria-label="Fechar modal" />
      <div ref={panelRef} className={`modal-panel modal-${size} ${className}`} tabIndex={-1}>
        <header className="modal-header">
          <div>
            {kicker && <span className="eyebrow">{kicker}</span>}
            {title && <h2>{title}</h2>}
          </div>
          <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer className="modal-footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
