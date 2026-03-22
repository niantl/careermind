import React from 'react';
import { BackNav, ProgressBar, Card, StepIndicator, CardTitle, CardDesc, BtnGhost, BtnPrimary, BtnAnalyze } from '../components/UI';
import { SUBJECTS, RATING_LABELS } from '../data/questionnaire';

/* ── Step 3: Academic Subjects ── */
export function StepSubjects({ profile, setProfile, onNext, onBack }) {
  const update = (id, val) => {
    setProfile(prev => ({ ...prev, subjects: { ...prev.subjects, [id]: parseInt(val) } }));
  };

  return (
    <div className="animate-in">
      <BackNav onBack={onBack} mode="a" modeLabel="Mode A · Skills → Career" />
      <ProgressBar value={75} label="Step 3 of 4 — Academic Strengths" pct="75%" />

      <Card>
        <StepIndicator>Step 3 / 4</StepIndicator>
        <CardTitle>Rate your academic strengths</CardTitle>
        <CardDesc>
          Drag each slider to rate your strength. Maps to{' '}
          <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '0.82em' }}>subjects[]</code>{' '}
          slot in career frames.
        </CardDesc>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.25rem' }}>
          {SUBJECTS.map(s => {
            const val = profile.subjects[s.id] || 2;
            return (
              <div key={s.id}>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
                  <span>{s.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)' }}>
                    {RATING_LABELS[val]}
                  </span>
                </label>
                <input
                  type="range" min={1} max={5} value={val}
                  onChange={e => update(s.id, e.target.value)}
                  style={{
                    WebkitAppearance: 'none', width: '100%', height: '3px',
                    background: `linear-gradient(to right, var(--accent) ${(val - 1) * 25}%, var(--surface3) ${(val - 1) * 25}%)`,
                    borderRadius: 100, outline: 'none', cursor: 'pointer',
                  }}
                />
              </div>
            );
          })}
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.25rem', gap: '0.85rem' }}>
        <BtnGhost onClick={onBack}>← Back</BtnGhost>
        <BtnPrimary onClick={onNext}>Next →</BtnPrimary>
      </div>
    </div>
  );
}

/* ── Step 4: Review Profile ── */
export function StepReview({ profile, onBack, onSubmit, loading }) {
  const strongSubjects = Object.entries(profile.subjects)
    .filter(([, v]) => v >= 3)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);

  const sections = [
    {
      label: `Interests (${profile.interests.size})`,
      color: 'var(--accent)', items: [...profile.interests],
    },
    {
      label: `Skills (${profile.skills.size})`,
      color: 'var(--purple)', items: [...profile.skills],
    },
    {
      label: `Strong Subjects (rating ≥ 3)`,
      color: 'var(--yellow)', items: strongSubjects,
    },
  ];

  return (
    <div className="animate-in">
      <BackNav onBack={onBack} mode="a" modeLabel="Mode A · Skills → Career" />
      <ProgressBar value={100} label="Step 4 of 4 — Review" pct="100%" />

      <Card>
        <StepIndicator>Step 4 / 4 — Review</StepIndicator>
        <CardTitle>Review Your Profile</CardTitle>
        <CardDesc>
          Your answers become facts for the inference engine. Forward chaining discovers careers from your data, then backward chaining validates each one with backtracking.
        </CardDesc>

        <div style={{ display: 'grid', gap: '0.8rem', marginTop: '1.1rem' }}>
          {sections.map(sec => (
            <div key={sec.label} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: 'var(--rs)', padding: '0.9rem 1rem',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: sec.color, marginBottom: '0.5rem' }}>
                {sec.label}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {sec.items.length > 0 ? sec.items.map(item => (
                  <span key={item} style={{
                    fontSize: '0.66rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
                    padding: '0.15rem 0.5rem', borderRadius: '100px',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                    color: sec.color,
                  }}>
                    {item}
                  </span>
                )) : (
                  <span style={{ color: 'var(--text-dimmer)', fontSize: '0.75rem' }}>None selected</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <BtnAnalyze onClick={onSubmit} loading={loading}>
        🧠 Analyze with AI Inference Engine
      </BtnAnalyze>
    </div>
  );
}
