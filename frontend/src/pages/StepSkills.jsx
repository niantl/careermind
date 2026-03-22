import React from 'react';
import { BackNav, ProgressBar, Card, StepIndicator, CardTitle, CardDesc, BtnGhost, BtnPrimary } from '../components/UI';
import { SKILLS } from '../data/questionnaire';

export default function StepSkills({ profile, setProfile, onNext, onBack }) {
  const toggle = (id) => {
    setProfile(prev => {
      const skills = new Set(prev.skills);
      skills.has(id) ? skills.delete(id) : skills.add(id);
      return { ...prev, skills };
    });
  };

  return (
    <div className="animate-in">
      <BackNav onBack={onBack} mode="a" modeLabel="Mode A · Skills → Career" />
      <ProgressBar value={50} label="Step 2 of 4 — Skills" pct="50%" />

      <Card>
        <StepIndicator>Step 2 / 4</StepIndicator>
        <CardTitle>What are your key skills?</CardTitle>
        <CardDesc>
          Select all skills you're comfortable with. These map to the{' '}
          <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '0.82em' }}>skills[]</code>{' '}
          slot in career frames.
        </CardDesc>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(148px, 1fr))',
          gap: '0.6rem', marginTop: '1.25rem',
        }}>
          {SKILLS.map(opt => {
            const sel = profile.skills.has(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => toggle(opt.id)}
                style={{
                  display: 'flex', flexDirection: 'column', gap: '0.35rem',
                  padding: '0.85rem 1rem', textAlign: 'left', width: '100%',
                  background: sel ? 'var(--purple-dim)' : 'var(--surface2)',
                  border: sel ? '1px solid var(--purple-border)' : '1px solid var(--border)',
                  borderRadius: 'var(--rs)', cursor: 'pointer', transition: 'all 0.16s',
                }}
                onMouseEnter={e => !sel && (e.currentTarget.style.borderColor = 'var(--border-hi)')}
                onMouseLeave={e => !sel && (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <span style={{ fontSize: '1.3rem' }}>{opt.emoji}</span>
                <span style={{ fontWeight: 600, fontSize: '0.82rem', color: sel ? '#fff' : 'var(--text)' }}>{opt.label}</span>
                <span style={{ fontSize: '0.68rem', color: sel ? 'rgba(139,127,255,0.65)' : 'var(--text-dim)' }}>{opt.sub}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.25rem', gap: '0.85rem' }}>
        <BtnGhost onClick={onBack}>← Back</BtnGhost>
        <BtnPrimary onClick={onNext} disabled={profile.skills.size === 0}>
          Next →
        </BtnPrimary>
      </div>
    </div>
  );
}
