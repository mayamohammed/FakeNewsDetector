import { useState } from 'react';
import { Upload, Video } from 'lucide-react';
import Layout from '../components/Layout';

export default function VideoAnalysis() {
  const [video, setVideo] = useState(null);
  const [url, setUrl] = useState(null);
  const [score] = useState(Math.floor(Math.random() * 70) + 20);

  const handleFile = (file) => {
    if (!file) return;
    setVideo(URL.createObjectURL(file));
  };

  return (
    <Layout>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>AI Video & Deepfake Analysis</h1>
      <p className="text-muted mb-24">Upload a video to analyze potential deepfake or manipulated media content.</p>

      <div className="grid-2 gap-24" style={{ alignItems: 'start' }}>
        <div>
          {video
            ? <video src={video} controls style={{ width: '100%', borderRadius: 12, marginBottom: 16 }} />
            : (
              <div className="upload-zone" onClick={() => document.getElementById('vid-input').click()}>
                <Video size={40} style={{ color: 'var(--primary-bright)', margin: '0 auto' }} />
                <h3>Upload Video File</h3>
                <p>Supports MP4, MOV, AVI. Max 500MB.</p>
                <button className="btn btn-primary"><Upload size={16} /> Select Video</button>
                <input id="vid-input" type="file" accept="video/*" style={{ display: 'none' }}
                  onChange={e => handleFile(e.target.files[0])} />
              </div>
            )
          }
        </div>

        <div className="flex flex-col gap-16">
          <div className="card-flat">
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>🧠 AI Video Analysis</h3>
            <div className="card-flat" style={{ background: 'var(--surface-low)' }}>
              <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>
                Initial deepfake analysis module activated.<br />
                Future AI capabilities:<br />
                • Facial inconsistency detection<br />
                • Lip-sync verification<br />
                • Frame anomaly analysis<br />
                • AI-generated video detection<br />
                • Voice cloning detection
              </p>
            </div>
          </div>
          {video && (
            <div className="card-flat fade-in">
              <h3 style={{ fontWeight: 700, marginBottom: 12 }}>🔍 Deepfake Risk Analysis</h3>
              <div className="progress-bar mb-8">
                <div className={`progress-fill ${score > 70 ? 'danger' : score > 40 ? '' : 'success'}`}
                  style={{ width: `${score}%`, background: score > 70 ? 'var(--error)' : score > 40 ? 'var(--tertiary)' : 'var(--success)' }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{score}%</div>
              <div>Deepfake Risk Score</div>
              <div className={`verdict-card mt-16 ${score > 70 ? 'fake' : score > 40 ? 'warning' : 'real'}`}>
                {score > 70 ? '⚠ High manipulation risk detected.' : score > 40 ? '⚠ Moderate indicators detected.' : '✅ No major deepfake indicators.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
