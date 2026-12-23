const ManifestModal = ({ getFormattedJsonString, copyToClipboard, setShowPreview }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(2, 6, 16, 0.72)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.08)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '860px',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
        color: '#eaf2ff',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)'
      }}>
        <div style={{ padding: '18px 22px', borderBottom: '1px solid rgba(127, 176, 255, 0.16)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', textAlign: 'left' }}>
              <p style={{ margin: 0, color: '#7fb0ff', fontSize: '0.72rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>Workspace</p>
              <h3 style={{ margin: 0, fontSize: '1rem', textTransform: 'uppercase', color: '#f5f9ff', textAlign: 'left' }}>Live block.json Preview</h3>
            </div>
            <span style={{ fontSize: '0.65rem', backgroundColor: 'rgba(47, 120, 255, 0.16)', color: '#b8d1ff', padding: '4px 8px', borderRadius: '999px', fontWeight: 'bold', letterSpacing: '0.08em', textTransform: 'uppercase' }}>JSON</span>
          </div>
          <button 
            onClick={() => setShowPreview(false)}
            style={{ background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.16)', color: '#eaf2ff', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold', width: '36px', height: '36px', borderRadius: '12px' }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: '22px', overflowY: 'auto', flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.03)', textAlign: 'left' }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '0.8rem', fontFamily: 'monospace', color: '#7fffb9', textAlign: 'left', backgroundColor: 'transparent' }}>
            {getFormattedJsonString()}
          </pre>
        </div>

        <div style={{ padding: '14px 22px', borderTop: '1px solid rgba(127, 176, 255, 0.16)', display: 'flex', justifyContent: 'flex-end', gap: '12px', backgroundColor: 'rgba(255, 255, 255, 0.04)' }}>
          <button 
            onClick={copyToClipboard}
            style={{ padding: '10px 14px', fontSize: '0.82rem', background: 'rgba(255, 255, 255, 0.12)', border: '1px solid rgba(255, 255, 255, 0.18)', borderRadius: '14px', cursor: 'pointer', color: '#eaf2ff', fontWeight: 'bold' }}
          >
            Copy JSON
          </button>
          <button 
            onClick={() => setShowPreview(false)}
            style={{ padding: '10px 14px', fontSize: '0.82rem', background: 'linear-gradient(135deg, #2f78ff 0%, #1a4ed8 100%)', border: 'none', borderRadius: '14px', cursor: 'pointer', color: '#ffffff', fontWeight: 'bold', boxShadow: '0 14px 30px rgba(26, 78, 216, 0.32)' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManifestModal;
