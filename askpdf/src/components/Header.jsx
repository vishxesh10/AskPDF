export function Header({ status, uploading, onUpload }) {
  return (
    <div className="header">
      <div className="header-title">
        <span className="dot"></span>
        <h2>ASKPDF</h2>
      </div>
      <div className="header-actions">
        {status && <span className="build-status">{status}</span>}
        <label className="upload-btn">
          {uploading ? 'Processing PDF...' : '📄 Upload PDF'}
          <input
            type="file"
            accept=".pdf"
            onChange={onUpload}
            disabled={uploading}
            style={{ display: 'none' }}
          />
        </label>
      </div>
    </div>
  );
}
