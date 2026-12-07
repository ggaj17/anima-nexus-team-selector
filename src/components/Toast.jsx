import { CheckCircle2, Sparkles, X } from 'lucide-react';

export function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-icon">
        <CheckCircle2 size={16} />
      </span>
      <span className="toast-copy">
        <small>NEXUS UPDATE</small>
        <strong>{message}</strong>
      </span>
      <span className="toast-spark"><Sparkles size={12} /></span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Fechar aviso">
        <X size={13} />
      </button>
    </div>
  );
}
