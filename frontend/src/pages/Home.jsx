import React, { useEffect, useState } from 'react';
import { FramesViewer } from '../components/UI';
import { fetchCareers } from '../api';

export default function Home({ onSelectA, onSelectB }) {
  const [frames, setFrames] = useState([]);

  useEffect(() => {
    fetchCareers().then(d => {
      setFrames(d.careers.slice(0, 5).map(c => [c.name, c]));
    }).catch(() => {});
  }, []);

  return (
    <div className="animate-in">
      {/* Mode cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '1rem', marginBottom: '2rem',
      }}
        className="mode-grid"
      >
        <ModeCard
          num="01"
          icon="🎯"
          title="Skills → Career"
          desc="Enter your interests, skills & academic strengths. The AI inference engine uses forward & backward chaining to recommend the best career paths for you."
          accent="var(--accent)"
          accentBg="var(--accent-dim)"
          accentBorder="var(--accent-border)"
          onClick={onSelectA}
        />
        <ModeCard
          num="02"
          icon="🔍"
          title="Career → Skills"
          desc="Already have a career in mind? Pick it and instantly see every skill, tool, subject, certification and step-by-step roadmap you need to get there."
          accent="var(--purple)"
          accentBg="var(--purple-dim)"
          accentBorder="var(--purple-border)"
          onClick={onSelectB}
        />
      </div>

      {/* Info card */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--r)', padding: '1.75rem',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.45rem' }}>
          Knowledge Base Preview
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.35rem' }}>
          What's inside CareerMind?
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: '1.25rem' }}>
          16 careers stored as AI frames. Two inference modes. Fully explainable reasoning.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.7rem', marginBottom: '1.4rem' }}>
          {[
            { icon: '🗂️', title: '16 Career Frames', desc: 'Each career is a frame with slots: skills, interests, subjects, salary, tools, roadmap' },
            { icon: '📏', title: '36 IF-THEN Rules', desc: 'IF interest=coding AND skill=programming THEN Software Engineer' },
            { icon: '→',  title: 'Forward Chaining', desc: 'Your inputs fire rules → career conclusions emerge from data automatically' },
            { icon: '↩',  title: 'Backward Chaining', desc: 'Each career is a goal → conditions verified → backtracks on failure' },
          ].map(f => (
            <div key={f.title} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: 'var(--rs)', padding: '0.95rem 1rem',
            }}>
              <div style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{f.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>
                {f.title}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
        </div>

        {frames.length > 0 && <FramesViewer frames={frames} maxHeight={220} />}
      </div>

      <style>{`
        @media (max-width: 520px) { .mode-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

function ModeCard({ num, icon, title, desc, accent, accentBg, accentBorder, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--surface)',
        border: `1.5px solid ${hov ? accentBorder : 'var(--border)'}`,
        borderRadius: 'var(--r)', padding: '1.75rem 1.5rem',
        cursor: 'pointer', transition: 'all 0.22s',
        position: 'relative', overflow: 'hidden',
        transform: hov ? 'translateY(-3px)' : 'none',
        boxShadow: hov ? `0 12px 40px ${accentBg}` : 'none',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '0.65rem', fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: '0.9rem',
      }}>
        Option {num}
      </div>
      <div style={{ fontSize: '2.2rem', marginBottom: '0.7rem' }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, color: '#fff', marginBottom: '0.4rem' }}>
        {title}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{desc}</div>
      <div style={{
        position: 'absolute', bottom: '1.3rem', right: '1.3rem',
        fontSize: '1rem', color: hov ? 'var(--text-dim)' : 'var(--text-dimmer)',
        transition: 'all 0.2s', transform: hov ? 'translate(3px,-3px)' : 'none',
      }}>↗</div>
    </div>
  );
}
