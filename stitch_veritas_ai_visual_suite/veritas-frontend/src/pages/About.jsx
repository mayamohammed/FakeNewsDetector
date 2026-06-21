import Layout from '../components/Layout';
import { Shield, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      <div style={{ background: 'linear-gradient(135deg, #004dcd20, #65fade10)', borderRadius: 16, padding: '48px 32px', textAlign: 'center', marginBottom: 32 }}>
        <Shield size={48} color="var(--primary-bright)" style={{ margin: '0 auto 16px' }} />
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16 }}>About VeritasAI</h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
          Definitive truth in a chaotic landscape. VeritasAI is an advanced platform designed to detect misinformation, deepfakes, and manipulated media with clinical precision.
        </p>
      </div>

      <div className="grid-2 gap-24 mb-32">
        <div className="card">
          <div className="flex items-center gap-12 mb-16">
            <div style={{ background: 'var(--surface-low)', padding: 12, borderRadius: 12 }}><Target size={24} color="var(--primary-bright)" /></div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>Project Mission</h2>
          </div>
          <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
            Our objective is to help journalists, researchers, and organizations identify fake news and deceptive media using state-of-the-art Artificial Intelligence and Natural Language Processing technologies. We aim to establish absolute truth by cutting through information noise.
          </p>
        </div>

        <div className="card">
          <div className="flex items-center gap-12 mb-16">
            <div style={{ background: 'var(--surface-low)', padding: 12, borderRadius: 12 }}><Users size={24} color="var(--secondary)" /></div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>Target Users</h2>
          </div>
          <ul style={{ color: 'var(--on-surface-variant)', lineHeight: 1.8, paddingLeft: 20 }}>
            <li>Journalists & Media Organizations</li>
            <li>Academic Researchers</li>
            <li>Government Institutions</li>
            <li>Social Media Fact-Checkers</li>
            <li>Corporate Security Teams</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
