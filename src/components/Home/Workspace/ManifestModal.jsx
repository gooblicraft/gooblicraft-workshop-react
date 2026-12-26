import { useEffect } from 'react';
import { icon } from './icons';
import './workspace.css';

const ManifestModal = ({ getFormattedJsonString, copyToClipboard, setShowPreview }) => {
  const close = () => setShowPreview(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setShowPreview(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setShowPreview]);

  return (
    <div className="bc bc_overlay" onClick={close}>
      <div className="bc_modal" role="dialog" aria-modal="true" aria-label="Block JSON preview" onClick={(e) => e.stopPropagation()}>
        <div className="bc_hero">
          <img src={icon('table')} alt="" />
          <div>
            <p className="bc_eyebrow">WORKSPACE</p>
            <h2>Live block.json Preview</h2>
          </div>
          <button className="bc_btn" onClick={close} aria-label="Close preview">✕</button>
        </div>
        <pre>{getFormattedJsonString()}</pre>
        <div className="bc_actions">
          <button className="bc_btn" onClick={copyToClipboard}>
            <img src={icon('copy')} alt="" />Copy JSON
          </button>
          <button className="bc_btn bc_green" onClick={close}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ManifestModal;
