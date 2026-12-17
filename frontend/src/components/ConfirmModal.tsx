import Modal from './Modal';

export default function ConfirmModal({ text, onYes, onClose, yesLabel = 'Supprimer' }: { text: string; onYes: () => void; onClose: () => void; yesLabel?: string }) {
  return (
    <Modal title="Confirmation" onClose={onClose}>
      <p className="confirm-text">{text}</p>
      <div className="foot2">
        <button className="btn ghost" onClick={onClose}>Annuler</button>
        <button className="btn danger-solid" onClick={onYes}>{yesLabel}</button>
      </div>
    </Modal>
  );
}
