import React, { useState } from 'react';
import { SectionLabel, Tag, Tabs, LogViewer, FramesViewer, Roadmap } from '../components/UI';

const RANK_COLORS = ['var(--accent)', 'var(--purple)', 'var(--yellow)'];
const RANK_CLASSES = ['r1', 'r2', 'r3'];

const RESULT_TABS = [
  { id: 'fc',   label: '→ Forward Chain' },
  { id: 'bc',   label: '↩ Backward Chain' },
  { id: 'kb',   label: '🗂 Knowledge Base' },
  { id: 'gap',  label: '📈 Skill Gap' },
  { id: 'road', label: '🗺 Roadmap' },
];

export default function Results({ result, onReset }) {
  const [tab, setTab] = useState('fc');
  const { recommendations, fcLog, bcLog, bcAccepted, bcRejected, totalRulesEvaluated } = result;

  // Build KB entries from frames in recommendations
  const allFrames = recommendations.map(r => [r.career, r.frame]);

  return (
    <div className="animate-in">
      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '1.5rem 0 1rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.6rem' }}>🎯</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
          Your Career Recommendations
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
          {bcAccepted.length} career{bcAccepted.length !== 1 ? 's' : ''} matched · {totalRulesEvaluated} rules evaluated
        </div>
      </div>

      {/* Top 3 Career Cards */}
      <SectionLabel>Top Career Matches</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {recommendations.map((rec, i) => (
          <CareerResultCard key={rec.career} rec={rec} rank={i} />
        ))}
      </div>

      {/* BC Rejected summary */}
      {bcRejected.length > 0 && (
        <>
          <SectionLabel>Rejected by Backward Chaining</SectionLabel>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--r)', padding: '1rem 1.2rem',
            display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
          }}>
            {bcRejected.slice(0, 6).map(r => (
              <div key={r.career} style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                <span style={{ color: 'var(--red)' }}>✗</span> {r.career}
                <span style={{ color: 'var(--text-dimmer)' }}> — {r.reason}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Inference Engine Tabs */}
      <SectionLabel>Inference Engine — Explainable AI</SectionLabel>
      <Tabs tabs={RESULT_TABS} active={tab} onChange={setTab} />

      {tab === 'fc' && <LogViewer logs={fcLog} accentClass="fc" />}
      {tab === 'bc' && <LogViewer logs={bcLog} accentClass="bc" />}
      {tab === 'kb' && (
        <FramesViewer frames={allFrames} maxHeight={400} />
      )}
      {tab === 'gap' && (
        <SkillGapPanel recommendations={recommendations} />
      )}
      {tab === 'road' && (
        <RoadmapPanel rec={recommendations[0]} />
      )}

      {/* Reset */}
      <button
        onClick={onReset}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
          width: '100%', marginTop: '1rem', padding: '0.8rem',
          background: 'var(--surface2)', color: 'var(--text-dim)',
          border: '1px solid var(--border)', borderRadius: 'var(--r)',
          fontFamily: 'var(--font-display)', fontSize: '0.88rem', fontWeight: 600,
          cursor: 'pointer', transition: 'all 0.18s',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border-hi)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
      >
        ↩ Start Over
      </button>
    </div>
  );
}

/* ── Single career result card ── */
function CareerResultCard({ rec, rank }) {
  const color = RANK_COLORS[rank];
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--r)', padding: '1.3rem',
      display: 'grid', gridTemplateColumns: 'auto 1fr auto',
      gap: '1rem', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      transition: 'border-color 0.18s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-hi)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* Left accent bar */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: color }} />

      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, opacity: 0.14 }}>
        {rank + 1}
      </div>

      <div>
        <div style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>{rec.frame.emoji}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>
          {rec.career}
        </div>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)', lineHeight: 1.55, marginBottom: '0.5rem' }}>
          {rec.frame.description}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {rec.frame.skills.slice(0, 3).map(s => <Tag key={s} variant="skill">{s}</Tag>)}
          <Tag variant="tool">{rec.frame.salary}</Tag>
          {rec.matchedRules.length > 0 && (
            <Tag variant="plain">{rec.matchedRules.length} rule{rec.matchedRules.length > 1 ? 's' : ''} fired</Tag>
          )}
        </div>
      </div>

      {/* Confidence */}
      <div style={{ textAlign: 'right', minWidth: 68 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color }}>
          {rec.confidence}%
        </div>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Match
        </div>
        <div style={{ width: 52, height: 3, background: 'var(--surface3)', borderRadius: 100, marginTop: '0.4rem', marginLeft: 'auto' }}>
          <div style={{ height: '100%', width: rec.confidence + '%', background: color, borderRadius: 100 }} />
        </div>
      </div>
    </div>
  );
}

/* ── Skill Gap Panel ── */
function SkillGapPanel({ recommendations }) {
  return (
    <div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.9rem' }}>
        Skills and interests missing for your top career matches:
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '0.75rem' }}>
        {recommendations.map(rec => {
          const { missingSkills, missingInterests } = rec.skillGap;
          const allMissing = [...missingSkills, ...missingInterests].slice(0, 5);
          return (
            <div key={rec.career} style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--rs)', padding: '1rem',
            }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>{rec.frame.emoji}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                {rec.career}
              </div>
              {allMissing.length === 0 ? (
                <div style={{ color: 'var(--accent)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                  ✓ Full profile match!
                </div>
              ) : (
                <>
                  {allMissing.map(m => (
                    <div key={m} style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--red)', marginBottom: '0.2rem' }}>
                      ✗ {m}
                    </div>
                  ))}
                  {missingSkills.length > 0 && (
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
                      💡 Focus: {missingSkills.slice(0, 2).join(', ')}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Roadmap Panel ── */
function RoadmapPanel({ rec }) {
  if (!rec) return null;
  return (
    <div>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--r)', padding: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <span style={{ fontSize: '2rem' }}>{rec.frame.emoji}</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
              Roadmap: {rec.career}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{rec.frame.duration}</div>
          </div>
        </div>
        <Roadmap steps={rec.frame.roadmap} />
      </div>
    </div>
  );
}
