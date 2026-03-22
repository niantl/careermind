import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import StepInterests from './pages/StepInterests';
import StepSkills from './pages/StepSkills';
import { StepSubjects, StepReview } from './pages/StepSubjectsReview';
import Results from './pages/Results';
import CareerExplorer from './pages/CareerExplorer';
import { ConceptBar, LoadingOverlay } from './components/UI';
import { runInference } from './api';

/* ── Views ── */
const VIEWS = {
  HOME: 'home',
  A1: 'a1', A2: 'a2', A3: 'a3', A4: 'a4', A5: 'a5',
  B: 'b',
};

/* ── Initial profile ── */
const makeProfile = () => ({
  interests: new Set(),
  skills: new Set(),
  subjects: {},
});

/* ── Loading steps ── */
const LOADING_STEPS = [
  'Loading knowledge frames…',
  'Running forward chaining…',
  'Firing inference rules…',
  'Running backward chaining…',
  'Backtracking on failed goals…',
  'Computing confidence scores…',
  'Building skill gap analysis…',
];

export default function App() {
  const [view, setView] = useState(VIEWS.HOME);
  const [profile, setProfile] = useState(makeProfile());
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState('');
  const [error, setError] = useState('');

  // Cycle loading steps
  useEffect(() => {
    if (!loading) return;
    let i = 0;
    setLoadStep(LOADING_STEPS[0]);
    const iv = setInterval(() => {
      i = (i + 1) % LOADING_STEPS.length;
      setLoadStep(LOADING_STEPS[i]);
    }, 400);
    return () => clearInterval(iv);
  }, [loading]);

  const go = (v) => { setView(v); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleInfer = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        interests: [...profile.interests],
        skills: [...profile.skills],
        subjects: profile.subjects,
      };
      const data = await runInference(payload);
      setResult(data);
      go(VIEWS.A5);
    } catch (err) {
      setError('Could not connect to the backend. Make sure the server is running on port 5000.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setProfile(makeProfile());
    setResult(null);
    setError('');
    go(VIEWS.HOME);
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 1.5rem 6rem' }}>
      {loading && <LoadingOverlay step={loadStep} />}

      {/* ── Header ── */}
      <header style={{ textAlign: 'center', padding: '2.5rem 0 1.5rem' }}>
        {/* Logo badge */}
        <div
          onClick={() => reset()}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(90,255,196,0.07)', border: '1px solid rgba(90,255,196,0.2)',
            borderRadius: '100px', padding: '0.35rem 0.9rem', cursor: 'pointer',
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent)',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem',
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          AI Expert System · v4.0
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#fff',
        }}>
          Career<span style={{ color: 'var(--accent)' }}>Mind</span>
        </h1>

        <p style={{
          margin: '0.6rem auto 0', color: 'var(--text-dim)', fontSize: '0.88rem',
          maxWidth: 480, lineHeight: 1.65,
        }}>
          AI-powered career guidance using Frames, Rule-Based Reasoning, Forward &amp; Backward Chaining
        </p>

        <ConceptBar />
      </header>

      {/* ── Error banner ── */}
      {error && (
        <div style={{
          background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.3)',
          borderRadius: 'var(--rs)', padding: '0.85rem 1rem',
          fontSize: '0.82rem', color: 'var(--red)', marginBottom: '1rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem',
        }}>
          <span>⚠️ {error}</span>
          <button onClick={() => setError('')} style={{ color: 'var(--red)', fontSize: '1rem', lineHeight: 1, background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
        </div>
      )}

      {/* ── Screens ── */}
      {view === VIEWS.HOME && (
        <Home onSelectA={() => go(VIEWS.A1)} onSelectB={() => go(VIEWS.B)} />
      )}

      {view === VIEWS.A1 && (
        <StepInterests
          profile={profile} setProfile={setProfile}
          onNext={() => go(VIEWS.A2)} onBack={() => go(VIEWS.HOME)}
        />
      )}

      {view === VIEWS.A2 && (
        <StepSkills
          profile={profile} setProfile={setProfile}
          onNext={() => go(VIEWS.A3)} onBack={() => go(VIEWS.A1)}
        />
      )}

      {view === VIEWS.A3 && (
        <StepSubjects
          profile={profile} setProfile={setProfile}
          onNext={() => go(VIEWS.A4)} onBack={() => go(VIEWS.A2)}
        />
      )}

      {view === VIEWS.A4 && (
        <StepReview
          profile={profile}
          onBack={() => go(VIEWS.A3)}
          onSubmit={handleInfer}
          loading={loading}
        />
      )}

      {view === VIEWS.A5 && result && (
        <Results result={result} onReset={reset} />
      )}

      {view === VIEWS.B && (
        <CareerExplorer onBack={() => go(VIEWS.HOME)} />
      )}
    </div>
  );
}
