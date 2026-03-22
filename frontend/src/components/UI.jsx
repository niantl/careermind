import React from 'react';

/* ── Tag pill ── */
export function Tag({ children, variant = 'plain' }) {
  const styles = {
    plain:   { color: 'var(--text-dim)', border: '1px solid var(--border)', background: 'transparent' },
    skill:   { color: 'var(--accent)', border: '1px solid var(--accent-border)', background: 'var(--accent-dim)' },
    tool:    { color: 'var(--yellow)', border: '1px solid rgba(255,209,102,0.25)', background: 'rgba(255,209,102,0.07)' },
    subject: { color: 'var(--purple)', border: '1px solid var(--purple-border)', background: 'var(--purple-dim)' },
    cert:    { color: 'var(--red)', border: '1px solid rgba(255,107,107,0.25)', background: 'rgba(255,107,107,0.07)' },
    interest:{ color: 'var(--text-dim)', border: '1px solid var(--border)', background: 'var(--surface2)' },
  };
  return (
    <span style={{
      display: 'inline-block',
      fontSize: '0.68rem',
      fontFamily: 'var(--font-mono)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      padding: '0.22rem 0.65rem',
      borderRadius: '100px',
      ...styles[variant],
    }}>
      {children}
    </span>
  );
}

/* ── Section label with line ── */
export function SectionLabel({ children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.6rem',
      margin: '2rem 0 0.9rem',
      fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
      textTransform: 'uppercase', letterSpacing: '0.1em',
      color: 'var(--text-dimmer)',
    }}>
      {children}
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
    </div>
  );
}

/* ── Card wrapper ── */
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--r)',
      padding: '1.75rem',
      marginBottom: '1rem',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── Step indicator ── */
export function StepIndicator({ children }) {
  return (
    <div style={{
      fontFamily: 'var(--font-mono)', fontSize: '0.66rem',
      color: 'var(--accent)', textTransform: 'uppercase',
      letterSpacing: '0.1em', marginBottom: '0.45rem',
    }}>
      {children}
    </div>
  );
}

/* ── Card title ── */
export function CardTitle({ children }) {
  return (
    <div style={{
      fontFamily: 'var(--font-display)', fontSize: '1.3rem',
      fontWeight: 700, color: '#fff',
    }}>
      {children}
    </div>
  );
}

/* ── Card description ── */
export function CardDesc({ children }) {
  return (
    <div style={{
      fontSize: '0.82rem', color: 'var(--text-dim)',
      marginTop: '0.35rem', lineHeight: 1.65,
    }}>
      {children}
    </div>
  );
}

/* ── Primary button ── */
export function BtnPrimary({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        padding: '0.75rem 1.5rem',
        background: disabled ? 'rgba(90,255,196,0.15)' : 'var(--accent)',
        color: disabled ? 'rgba(90,255,196,0.4)' : '#070810',
        fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700,
        borderRadius: 'var(--rs)', cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.18s',
      }}
      onMouseEnter={e => !disabled && (e.currentTarget.style.transform = 'translateY(-1px)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
    >
      {children}
    </button>
  );
}

/* ── Ghost button ── */
export function BtnGhost({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
        padding: '0.72rem 1.4rem',
        background: 'transparent', color: 'var(--text-dim)',
        border: '1px solid var(--border)',
        fontFamily: 'var(--font-display)', fontSize: '0.86rem', fontWeight: 600,
        borderRadius: 'var(--rs)', cursor: 'pointer', transition: 'all 0.18s',
      }}
      onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border-hi)'; }}
      onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      {children}
    </button>
  );
}

/* ── Analyze button ── */
export function BtnAnalyze({ children, onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
        width: '100%', padding: '1rem 2rem', marginTop: '0.5rem',
        background: loading
          ? 'rgba(139,127,255,0.2)'
          : 'linear-gradient(135deg, var(--purple), var(--accent))',
        color: '#fff', fontFamily: 'var(--font-display)',
        fontSize: '1rem', fontWeight: 700,
        borderRadius: 'var(--r)', cursor: loading ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
    >
      {loading ? (
        <>
          <span style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
          Running Inference Engine…
        </>
      ) : children}
    </button>
  );
}

/* ── Progress bar ── */
export function ProgressBar({ value, label, pct }) {
  return (
    <div style={{ marginBottom: '1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-dim)', letterSpacing: '0.05em' }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-dim)' }}>{pct}</span>
      </div>
      <div style={{ height: '2px', background: 'var(--surface3)', borderRadius: 100, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: value + '%',
          background: 'linear-gradient(90deg, var(--purple), var(--accent))',
          borderRadius: 100,
          transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
        }} />
      </div>
    </div>
  );
}

/* ── Back nav row ── */
export function BackNav({ onBack, mode, modeLabel }) {
  const isA = mode === 'a';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.4rem' }}>
      <button
        onClick={onBack}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
          background: 'transparent', border: '1px solid var(--border)',
          borderRadius: 'var(--rs)', padding: '0.35rem 0.85rem',
          color: 'var(--text-dim)', fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.18s',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border-hi)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
      >
        ← Back
      </button>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.62rem', textTransform: 'uppercase',
        letterSpacing: '0.06em', padding: '0.2rem 0.6rem', borderRadius: '100px',
        color: isA ? 'var(--accent)' : 'var(--purple)',
        background: isA ? 'var(--accent-dim)' : 'var(--purple-dim)',
        border: `1px solid ${isA ? 'var(--accent-border)' : 'var(--purple-border)'}`,
      }}>
        {modeLabel}
      </span>
    </div>
  );
}

/* ── Frames code viewer ── */
export function FramesViewer({ frames, maxHeight = 220 }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--r)', overflow: 'hidden',
    }}>
      <div style={{
        background: 'var(--surface2)', padding: '0.8rem 1.2rem',
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        borderBottom: '1px solid var(--border)',
      }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => (
          <span key={c} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
        ))}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-dim)', marginLeft: 4 }}>
          knowledge_base.json
        </span>
      </div>
      <div style={{
        padding: '1rem 1.2rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
        lineHeight: 1.9, maxHeight, overflowY: 'auto',
      }}>
        {frames.map(([name, f]) => (
          <div key={name} style={{ marginBottom: '0.85rem' }}>
            <div style={{ color: 'var(--purple)' }}>Frame: {name} {f.emoji}</div>
            <div style={{ paddingLeft: '1rem' }}>
              <span style={{ color: 'var(--yellow)' }}>skills</span>
              <span style={{ color: 'var(--text-dim)' }}> → </span>
              <span style={{ color: 'var(--accent)' }}>[{f.skills.join(', ')}]</span>
            </div>
            <div style={{ paddingLeft: '1rem' }}>
              <span style={{ color: 'var(--yellow)' }}>interests</span>
              <span style={{ color: 'var(--text-dim)' }}> → </span>
              <span style={{ color: 'var(--accent)' }}>[{f.interests.join(', ')}]</span>
            </div>
            <div style={{ paddingLeft: '1rem' }}>
              <span style={{ color: 'var(--yellow)' }}>subjects</span>
              <span style={{ color: 'var(--text-dim)' }}> → </span>
              <span style={{ color: 'var(--accent)' }}>[{f.subjects.join(', ')}]</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Roadmap ── */
export function Roadmap({ steps, accentColor = 'var(--accent)' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: '0.85rem', position: 'relative' }}>
          {i < steps.length - 1 && (
            <div style={{ position: 'absolute', left: 13, top: 28, bottom: 0, width: 1, background: 'var(--border)' }} />
          )}
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: 'var(--surface2)', border: '1px solid var(--border-hi)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: accentColor, zIndex: 1, flexShrink: 0,
          }}>
            {i + 1}
          </div>
          <div style={{ paddingBottom: '1.1rem' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.86rem', fontWeight: 700, color: '#fff', marginBottom: '0.18rem' }}>
              {s.phase || s.p}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
              {s.items || s.i}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Log viewer (FC / BC logs) ── */
export function LogViewer({ logs, accentClass }) {
  const colours = {
    ok:       'rgba(90,255,196,0.8)',
    fail:     'rgba(255,107,107,0.68)',
    info:     'var(--text-dim)',
    goal:     'rgba(139,127,255,0.9)',
    backtrack:'rgba(255,209,102,0.78)',
    match:    'var(--accent)',
  };
  const icons = { ok:'✓', fail:'✗', info:'→', goal:'◎', backtrack:'↩', match:'★' };

  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--r)', overflow: 'hidden',
    }}>
      <div style={{
        padding: '0.75rem 1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
        fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.05em',
        textTransform: 'uppercase', borderBottom: '1px solid var(--border)',
        background: accentClass === 'fc' ? 'rgba(90,255,196,0.04)' : 'rgba(139,127,255,0.04)',
        color: accentClass === 'fc' ? 'var(--accent)' : 'var(--purple)',
      }}>
        {accentClass === 'fc' ? '⚡ Forward Chaining — Data → Conclusion' : '↩ Backward Chaining — Goal → Validation + Backtracking'}
      </div>
      <div style={{
        padding: '0.9rem 1.1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
        lineHeight: 2, maxHeight: 320, overflowY: 'auto',
      }}>
        {logs.map((l, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', paddingLeft: l.indent ? '1.4rem' : 0 }}>
            <span style={{ flexShrink: 0, marginTop: '0.22rem', color: colours[l.type] || 'var(--text-dim)' }}>
              {icons[l.type] || '·'}
            </span>
            <span style={{ flex: 1, wordBreak: 'break-word', color: colours[l.type] || 'var(--text-dim)', fontWeight: l.type === 'match' || l.type === 'goal' ? 500 : 400 }}>
              {l.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Tabs ── */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{
      display: 'flex', gap: '0.18rem',
      background: 'var(--surface2)', borderRadius: 'var(--rs)',
      padding: '0.18rem', marginBottom: '0.9rem', overflowX: 'auto',
    }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            flex: 1, minWidth: 'fit-content', padding: '0.48rem 0.9rem',
            borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
            textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
            color: active === t.id ? 'var(--text)' : 'var(--text-dim)',
            background: active === t.id ? 'var(--surface)' : 'transparent',
            border: active === t.id ? '1px solid var(--border)' : 'none',
            cursor: 'pointer', transition: 'all 0.16s',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ── Loading spinner overlay ── */
export function LoadingOverlay({ step }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(7,8,16,0.93)',
      zIndex: 200, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '1.4rem',
      backdropFilter: 'blur(10px)',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        border: '3px solid var(--surface3)',
        borderTopColor: 'var(--accent)',
        animation: 'spin 0.75s linear infinite',
      }} />
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        Running Inference Engine
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent)', textAlign: 'center', lineHeight: 2 }}>
        {step}
      </div>
    </div>
  );
}

/* ── Concept tags bar ── */
export function ConceptBar() {
  const tags = [
    { label: '🧠 Frames (KR)', color: 'var(--accent)', bg: 'var(--accent-dim)', border: 'var(--accent-border)' },
    { label: '⚙️ Rule-Based System', color: 'var(--purple)', bg: 'var(--purple-dim)', border: 'var(--purple-border)' },
    { label: '→ Forward Chaining', color: 'var(--yellow)', bg: 'rgba(255,209,102,0.07)', border: 'rgba(255,209,102,0.25)' },
    { label: '↩ Backward Chaining', color: 'var(--red)', bg: 'rgba(255,107,107,0.07)', border: 'rgba(255,107,107,0.25)' },
  ];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', justifyContent: 'center', margin: '1rem 0 1.6rem' }}>
      {tags.map(t => (
        <span key={t.label} style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.62rem', textTransform: 'uppercase',
          letterSpacing: '0.05em', padding: '0.22rem 0.7rem', borderRadius: '100px',
          color: t.color, background: t.bg, border: `1px solid ${t.border}`,
        }}>
          {t.label}
        </span>
      ))}
    </div>
  );
}
