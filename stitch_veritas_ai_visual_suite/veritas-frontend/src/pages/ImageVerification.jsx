import { useState } from 'react';
import { Search, Upload, Camera, Calendar, MapPin, Code2, ToggleRight } from 'lucide-react';
import Layout from '../components/Layout';
import { analyzeImage } from '../api/veritasApi';

export default function ImageVerification() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [drag, setDrag] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(file);
    setLoading(true); setResult(null);
    try {
      const r = await analyzeImage();
      setResult(r.data);
    } catch { } finally { setLoading(false); }
  };

  return (
    <Layout>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>Image Verification</h1>
      <p className="text-muted mb-24">Upload an image to analyze cryptographic signatures, EXIF data, and potential manipulation patterns.</p>

      <div className="grid-2 gap-24" style={{ alignItems: 'start' }}>
        <div>
          {preview ? (
            <div className="card mb-16" style={{ padding: 0, overflow: 'hidden' }}>
              <img src={preview} alt="Uploaded" style={{ width: '100%', maxHeight: 260, objectFit: 'cover' }} />
            </div>
          ) : null}
          <div
            className={`upload-zone ${drag ? 'drag-over' : ''}`}
            onDragOver={e => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={e => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => document.getElementById('img-input').click()}
          >
            <Search size={40} style={{ color: 'var(--primary-bright)', margin: '0 auto' }} />
            <h3>Click to Upload or Drag and Drop</h3>
            <p>Supports JPG, PNG, WEBP up to 50MB. High-resolution preferred for ELA.</p>
            <button className="btn btn-primary" onClick={e => { e.stopPropagation(); document.getElementById('img-input').click(); }}>
              <Upload size={16} /> Select File
            </button>
            <input id="img-input" type="file" accept="image/*" style={{ display: 'none' }}
              onChange={e => handleFile(e.target.files[0])} />
          </div>
        </div>

        <div>
          <div className="card-flat">
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-8">
                <ToggleRight size={18} style={{ color: 'var(--primary-bright)' }} />
                <span style={{ fontWeight: 700 }}>Verification Results</span>
              </div>
              <span className={`badge ${result ? (result.manipulation_score > 70 ? 'badge-fake' : result.manipulation_score > 40 ? 'badge-warning' : 'badge-real') : 'badge-neutral'}`}>
                {loading ? 'Analyzing...' : result ? result.verdict : 'Standby'}
              </span>
            </div>
            {loading && <div className="flex items-center justify-between" style={{ justifyContent: 'center', padding: 24 }}><div className="spinner" /></div>}
            {!result && !loading && <p className="text-muted text-sm">Upload an image to compute authenticity index.</p>}
            {result && (
              <>
                <div className="metric-card mb-16">
                  <div className="text-sm text-muted mb-8">Manipulation Score</div>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>{result.manipulation_score}%</div>
                  <div className="progress-bar mt-8">
                    <div className={`progress-fill ${result.manipulation_score > 70 ? 'danger' : result.manipulation_score > 40 ? '' : 'success'}`}
                      style={{ width: `${result.manipulation_score}%`, background: result.manipulation_score > 70 ? 'var(--error)' : result.manipulation_score > 40 ? 'var(--tertiary)' : 'var(--success)' }} />
                  </div>
                </div>
                <div style={{ fontWeight: 600, marginBottom: 12 }}>EXIF Data</div>
                <div className="grid-2 gap-8">
                  {[
                    { icon: Camera, label: 'CAMERA', val: result.exif?.camera },
                    { icon: Calendar, label: 'DATE CAPTURED', val: result.exif?.date_captured },
                    { icon: MapPin, label: 'LOCATION (GPS)', val: result.exif?.location, italic: true },
                    { icon: Code2, label: 'SOFTWARE/EDITOR', val: result.exif?.software },
                  ].map(({ icon: Icon, label, val, italic }) => (
                    <div key={label} className="card-flat" style={{ padding: 12 }}>
                      <div className="flex items-center gap-6 mb-4">
                        <Icon size={12} style={{ color: 'var(--outline)' }} />
                        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--on-surface-variant)' }}>{label}</span>
                      </div>
                      <div style={{ fontSize: 13, fontStyle: italic ? 'italic' : 'normal', color: italic ? 'var(--on-surface-variant)' : 'var(--on-surface)' }}>{val}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-16">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>Error Level Analysis (ELA)</div>
                    <div className="text-muted text-sm">Highlight areas with different compression levels.</div>
                  </div>
                  <div style={{ width: 40, height: 22, background: result.ela_available ? 'var(--primary-bright)' : 'var(--outline-variant)', borderRadius: 11, position: 'relative', cursor: 'pointer' }}>
                    <div style={{ width: 18, height: 18, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: result.ela_available ? 20 : 2, transition: '0.2s' }} />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
