import React, { useState, useEffect, useMemo } from 'react';
import { BackNav, Tag, Roadmap, FramesViewer } from '../components/UI';
import { fetchCareers, fetchFields } from '../api';

/* ── Type badge colours ── */
const TYPE_COLORS = {
  Course:      { color: 'var(--accent)',  bg: 'var(--accent-dim)',   border: 'var(--accent-border)' },
  Certificate: { color: 'var(--purple)',  bg: 'var(--purple-dim)',   border: 'var(--purple-border)' },
  Tutorial:    { color: 'var(--yellow)',  bg: 'rgba(255,209,102,0.08)', border: 'rgba(255,209,102,0.25)' },
  Video:       { color: '#ff8fab',        bg: 'rgba(255,143,171,0.08)', border: 'rgba(255,143,171,0.25)' },
  Blog:        { color: '#74c0fc',        bg: 'rgba(116,192,252,0.08)', border: 'rgba(116,192,252,0.25)' },
  Platform:    { color: '#a9e34b',        bg: 'rgba(169,227,75,0.08)',  border: 'rgba(169,227,75,0.25)' },
  Reference:   { color: 'var(--text-dim)',bg: 'var(--surface3)',     border: 'var(--border)' },
  Research:    { color: '#da77f2',        bg: 'rgba(218,119,242,0.08)', border: 'rgba(218,119,242,0.25)' },
  Practice:    { color: 'var(--yellow)',  bg: 'rgba(255,209,102,0.08)', border: 'rgba(255,209,102,0.25)' },
  Community:   { color: '#63e6be',        bg: 'rgba(99,230,190,0.08)',  border: 'rgba(99,230,190,0.25)' },
  Journal:     { color: '#ffa94d',        bg: 'rgba(255,169,77,0.08)',  border: 'rgba(255,169,77,0.25)' },
  Material:    { color: 'var(--accent)',  bg: 'var(--accent-dim)',   border: 'var(--accent-border)' },
  Data:        { color: '#74c0fc',        bg: 'rgba(116,192,252,0.08)', border: 'rgba(116,192,252,0.25)' },
  Tool:        { color: '#a9e34b',        bg: 'rgba(169,227,75,0.08)',  border: 'rgba(169,227,75,0.25)' },
};

const DETAIL_TABS = [
  { id: 'overview',   label: 'Overview' },
  { id: 'skills',     label: '✅ Skills Checklist' },
  { id: 'resources',  label: '📚 Resources' },
  { id: 'roadmap',    label: 'Roadmap' },
  { id: 'frame',      label: '🗂 AI Frame' },
];

export default function CareerExplorer({ onBack }) {
  const [careers, setCareers]     = useState([]);
  const [fields, setFields]       = useState([]);
  const [activeField, setField]   = useState('All');
  const [search, setSearch]       = useState('');
  const [selected, setSelected]   = useState(null);
  const [loading, setLoading]     = useState(true);
  const [detailTab, setDetailTab] = useState('overview');
  // checkedSkills: { [careerName]: Set of checked skill ids }
  const [checkedSkills, setCheckedSkills] = useState({});

  useEffect(() => {
    Promise.all([fetchCareers(), fetchFields()])
      .then(([cData, fData]) => {
        setCareers(cData.careers);
        setFields(['All', ...fData.fields]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return careers.filter(c => {
      const matchField = activeField === 'All' || c.field === activeField;
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.field.toLowerCase().includes(q)
        || c.skills.some(s => s.toLowerCase().includes(q))
        || c.tools.some(t => t.toLowerCase().includes(q));
      return matchField && matchQ;
    });
  }, [careers, activeField, search]);

  const selectCareer = (c) => {
    setSelected(c);
    setDetailTab('overview');
    setTimeout(() => document.getElementById('career-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };

  const toggleSkill = (careerName, skill) => {
    setCheckedSkills(prev => {
      const cur = new Set(prev[careerName] || []);
      cur.has(skill) ? cur.delete(skill) : cur.add(skill);
      return { ...prev, [careerName]: cur };
    });
  };

  const getChecked = (careerName) => checkedSkills[careerName] || new Set();

  return (
    <div className="animate-in">
      <BackNav onBack={onBack} mode="b" modeLabel="Mode B · Career → Skills" />

      {/* ── Search + Filter Card ── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.75rem', marginBottom: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--purple)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.45rem' }}>
          Career Explorer — {careers.length} careers
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '0.35rem' }}>
          Choose a Career
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: '1.2rem', lineHeight: 1.65 }}>
          Select any career to see skills checklist, learning resources with links, roadmap, and the full AI knowledge frame.
        </div>

        {/* Search */}
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by career, field, skill, or tool…"
          style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--rs)', padding: '0.7rem 1rem', color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '0.86rem', outline: 'none', transition: 'border-color 0.18s', marginBottom: '0.9rem' }}
          onFocus={e => e.target.style.borderColor = 'var(--border-hi)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />

        {/* Field filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginBottom: '1.1rem' }}>
          {fields.map(f => (
            <button key={f} onClick={() => setField(f)} style={{
              fontSize: '0.63rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
              letterSpacing: '0.05em', padding: '0.26rem 0.72rem', borderRadius: '100px', cursor: 'pointer', transition: 'all 0.16s',
              background: activeField === f ? 'var(--purple-dim)' : 'transparent',
              border: activeField === f ? '1px solid var(--purple-border)' : '1px solid var(--border)',
              color: activeField === f ? 'var(--purple)' : 'var(--text-dim)',
            }}>{f}</button>
          ))}
        </div>

        {/* Career grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Loading careers…</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.6rem' }}>
            {filtered.length === 0
              ? <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '1.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>No careers match your search.</div>
              : filtered.map(c => {
                  const checked = getChecked(c.name);
                  const pct = c.skills?.length ? Math.round((checked.size / c.skills.length) * 100) : 0;
                  return (
                    <button key={c.name} onClick={() => selectCareer(c)} style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.3rem',
                      padding: '0.9rem', textAlign: 'left', width: '100%',
                      background: selected?.name === c.name ? 'var(--purple-dim)' : 'var(--surface2)',
                      border: selected?.name === c.name ? '1.5px solid var(--purple-border)' : '1px solid var(--border)',
                      borderRadius: 'var(--rs)', cursor: 'pointer', transition: 'all 0.16s',
                    }}
                      onMouseEnter={e => selected?.name !== c.name && (e.currentTarget.style.borderColor = 'var(--border-hi)')}
                      onMouseLeave={e => selected?.name !== c.name && (e.currentTarget.style.borderColor = 'var(--border)')}
                    >
                      <span style={{ fontSize: '1.4rem' }}>{c.emoji}</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: 700, color: selected?.name === c.name ? '#fff' : 'var(--text)' }}>
                        {c.name}
                      </span>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{c.field}</span>
                      {/* Mini progress on card if any skills checked */}
                      {pct > 0 && (
                        <div style={{ width: '100%', marginTop: '0.2rem' }}>
                          <div style={{ height: 2, background: 'var(--surface3)', borderRadius: 100 }}>
                            <div style={{ height: '100%', width: pct + '%', background: 'var(--accent)', borderRadius: 100, transition: 'width 0.3s' }} />
                          </div>
                          <div style={{ fontSize: '0.58rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: '0.18rem' }}>{pct}% skills</div>
                        </div>
                      )}
                    </button>
                  );
                })
            }
          </div>
        )}
      </div>

      {/* ── Career Detail Panel ── */}
      {selected && (
        <div id="career-detail" className="animate-in" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.75rem' }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1.1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '2.6rem' }}>{selected.emoji}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 800, color: '#fff' }}>{selected.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '0.18rem' }}>{selected.field}</div>
            </div>
            <span style={{ marginLeft: 'auto', background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: '0.7rem', fontWeight: 600, fontFamily: 'var(--font-mono)', padding: '0.3rem 0.85rem', borderRadius: '100px', border: '1px solid var(--accent-border)' }}>
              {selected.salary}
            </span>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', marginBottom: '1.25rem' }}>
            {[{ label: 'Demand', val: selected.demand }, { label: 'Duration', val: selected.duration }, { label: 'Salary', val: selected.salary }].map(s => (
              <div key={s.label} style={{ background: 'var(--surface2)', borderRadius: 'var(--rs)', padding: '0.85rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-dim)', marginBottom: '0.3rem' }}>{s.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{s.val}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', lineHeight: 1.65, marginBottom: '1.25rem' }}>{selected.description}</p>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.18rem', background: 'var(--surface2)', borderRadius: 'var(--rs)', padding: '0.18rem', marginBottom: '1.25rem', overflowX: 'auto' }}>
            {DETAIL_TABS.map(t => (
              <button key={t.id} onClick={() => setDetailTab(t.id)} style={{
                flex: 1, minWidth: 'fit-content', padding: '0.48rem 0.9rem', borderRadius: 6,
                fontFamily: 'var(--font-mono)', fontSize: '0.62rem', textTransform: 'uppercase',
                letterSpacing: '0.05em', whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all 0.16s',
                color: detailTab === t.id ? 'var(--text)' : 'var(--text-dim)',
                background: detailTab === t.id ? 'var(--surface)' : 'transparent',
                border: detailTab === t.id ? '1px solid var(--border)' : 'none',
              }}>{t.label}</button>
            ))}
          </div>

          {/* ── Tab: Overview ── */}
          {detailTab === 'overview' && (
            <div>
              <TagSection label="Skills needed" tags={selected.skills} variant="skill" />
              <TagSection label="Key subjects" tags={selected.subjects} variant="subject" />
              <TagSection label="Certifications" tags={selected.certifications} variant="cert" />
              <TagSection label="Interests this career suits" tags={selected.interests} variant="interest" />
            </div>
          )}

          {/* ── Tab: Skills Checklist ── */}
          {detailTab === 'skills' && (
            <SkillsChecklist
              career={selected}
              checked={getChecked(selected.name)}
              onToggle={(skill) => toggleSkill(selected.name, skill)}
            />
          )}

          {/* ── Tab: Resources ── */}
          {detailTab === 'resources' && (
            <ResourcesPanel resources={selected.resources || []} careerName={selected.name} />
          )}

          {/* ── Tab: Roadmap ── */}
          {detailTab === 'roadmap' && (
            <Roadmap steps={selected.roadmap} accentColor="var(--purple)" />
          )}

          {/* ── Tab: AI Frame ── */}
          {detailTab === 'frame' && (
            <div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.85rem', lineHeight: 1.6 }}>
                This is the internal knowledge representation of <strong style={{ color: 'var(--text)' }}>{selected.name}</strong> as an AI frame. The inference engine uses these slots to match against your profile.
              </p>
              <FramesViewer frames={[[selected.name, selected]]} maxHeight={400} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SKILLS CHECKLIST — with completion bar
   ═══════════════════════════════════════════════ */
function SkillsChecklist({ career, checked, onToggle }) {
  const allSkills = [
    ...career.skills.map(s => ({ id: s, label: s, category: 'Core Skill', color: 'var(--accent)' })),
    ...career.tools.map(t => ({ id: t, label: t, category: 'Tool / Software', color: 'var(--yellow)' })),
    ...(career.subjects || []).map(s => ({ id: s, label: s, category: 'Academic Subject', color: 'var(--purple)' })),
  ];

  const total = allSkills.length;
  const done  = allSkills.filter(s => checked.has(s.id)).length;
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0;

  const groups = [
    { label: 'Core Skills', items: career.skills.map(s => ({ id: s, label: s })), color: 'var(--accent)', border: 'var(--accent-border)', bg: 'var(--accent-dim)' },
    { label: 'Tools & Software', items: career.tools.map(t => ({ id: t, label: t })), color: 'var(--yellow)', border: 'rgba(255,209,102,0.25)', bg: 'rgba(255,209,102,0.07)' },
    { label: 'Academic Subjects', items: (career.subjects || []).map(s => ({ id: s, label: s })), color: 'var(--purple)', border: 'var(--purple-border)', bg: 'var(--purple-dim)' },
  ];

  // Badge message
  let badge = null;
  if (pct === 100) badge = { text: '🎉 All done! You\'re ready for this career.', color: 'var(--accent)' };
  else if (pct >= 70) badge = { text: '🔥 Almost there — keep going!', color: 'var(--yellow)' };
  else if (pct >= 40) badge = { text: '💪 Good progress — keep checking off skills.', color: 'var(--purple)' };
  else if (pct > 0)   badge = { text: '🚀 Great start! Tick skills you already have.', color: 'var(--text-dim)' };

  return (
    <div>
      {/* ── Completion bar ── */}
      <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.75rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
              Skill Completion
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>
              Tick the skills and tools you already have
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: pct === 100 ? 'var(--accent)' : pct >= 70 ? 'var(--yellow)' : 'var(--purple)', lineHeight: 1 }}>
              {pct}%
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-dim)' }}>{done}/{total} items</div>
          </div>
        </div>

        {/* Progress track */}
        <div style={{ height: 10, background: 'var(--surface3)', borderRadius: 100, overflow: 'hidden', marginBottom: '0.75rem' }}>
          <div style={{
            height: '100%',
            width: pct + '%',
            background: pct === 100
              ? 'var(--accent)'
              : 'linear-gradient(90deg, var(--purple), var(--accent))',
            borderRadius: 100,
            transition: 'width 0.4s cubic-bezier(0.4,0,0.2,1)',
          }} />
        </div>

        {/* Segment legend */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {groups.map(g => {
            const gDone = g.items.filter(i => checked.has(i.id)).length;
            return (
              <div key={g.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: g.color, display: 'inline-block' }} />
                {g.label}: {gDone}/{g.items.length}
              </div>
            );
          })}
        </div>

        {/* Badge */}
        {badge && (
          <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: badge.color, fontWeight: 500 }}>
            {badge.text}
          </div>
        )}
      </div>

      {/* ── Checklist groups ── */}
      {groups.map(g => (
        <div key={g.label} style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dimmer)', marginBottom: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {g.label}
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ color: g.color }}>{g.items.filter(i => checked.has(i.id)).length}/{g.items.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {g.items.map(item => {
              const isChecked = checked.has(item.id);
              return (
                <label key={item.id} style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  background: isChecked ? g.bg : 'var(--surface2)',
                  border: isChecked ? `1px solid ${g.border}` : '1px solid var(--border)',
                  borderRadius: 'var(--rs)', cursor: 'pointer', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => !isChecked && (e.currentTarget.style.borderColor = 'var(--border-hi)')}
                  onMouseLeave={e => !isChecked && (e.currentTarget.style.borderColor = 'var(--border)')}
                >
                  {/* Custom checkbox */}
                  <div
                    onClick={() => onToggle(item.id)}
                    style={{
                      width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                      background: isChecked ? g.color : 'var(--surface3)',
                      border: isChecked ? `1.5px solid ${g.color}` : '1.5px solid var(--border-hi)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.15s', cursor: 'pointer',
                    }}
                  >
                    {isChecked && (
                      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                        <path d="M1 4L4 7.5L10 1" stroke="#070810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span onClick={() => onToggle(item.id)} style={{
                    flex: 1, fontSize: '0.84rem', fontWeight: 500,
                    color: isChecked ? '#fff' : 'var(--text)',
                    textDecoration: isChecked ? 'none' : 'none',
                  }}>
                    {item.label}
                  </span>
                  {isChecked && (
                    <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: g.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      ✓ Done
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </div>
      ))}

      {/* Reset button */}
      {done > 0 && (
        <button
          onClick={() => g => groups.forEach(gr => gr.items.forEach(i => checked.has(i.id) && onToggle(i.id)))}
          style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', background: 'transparent', border: 'none', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          Clear all selections
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   RESOURCES PANEL — with links
   ═══════════════════════════════════════════════ */
function ResourcesPanel({ resources, careerName }) {
  const [filter, setFilter] = useState('All');
  const types = ['All', ...new Set(resources.map(r => r.type))];

  const visible = filter === 'All' ? resources : resources.filter(r => r.type === filter);

  if (!resources || resources.length === 0) {
    return <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', padding: '1rem 0' }}>No resources available yet.</div>;
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
            Learning Resources
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)', marginTop: '0.15rem' }}>
            Curated links to learn {careerName} skills
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
            ● {resources.filter(r => r.free).length} free
          </span>
          <span style={{ fontSize: '0.62rem', color: 'var(--text-dimmer)' }}>·</span>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--yellow)' }}>
            ◆ {resources.filter(r => !r.free).length} paid
          </span>
        </div>
      </div>

      {/* Type filter pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.1rem' }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            fontSize: '0.62rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
            letterSpacing: '0.05em', padding: '0.22rem 0.65rem', borderRadius: '100px', cursor: 'pointer', transition: 'all 0.15s',
            background: filter === t ? 'var(--accent-dim)' : 'transparent',
            border: filter === t ? '1px solid var(--accent-border)' : '1px solid var(--border)',
            color: filter === t ? 'var(--accent)' : 'var(--text-dim)',
          }}>{t}</button>
        ))}
      </div>

      {/* Resource cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {visible.map((r, i) => {
          const tc = TYPE_COLORS[r.type] || TYPE_COLORS.Reference;
          return (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.1rem',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--rs)',
                textDecoration: 'none',
                transition: 'all 0.16s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hi)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
            >
              {/* Type badge */}
              <span style={{
                flexShrink: 0, fontSize: '0.6rem', fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                padding: '0.2rem 0.55rem', borderRadius: '100px',
                color: tc.color, background: tc.bg, border: `1px solid ${tc.border}`,
                minWidth: 60, textAlign: 'center',
              }}>
                {r.type}
              </span>

              {/* Title + URL */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.title}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dimmer)', fontFamily: 'var(--font-mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.url.replace('https://', '').split('/')[0]}
                </div>
              </div>

              {/* Free / Paid badge */}
              <span style={{
                flexShrink: 0, fontSize: '0.62rem', fontFamily: 'var(--font-mono)',
                padding: '0.18rem 0.55rem', borderRadius: '100px',
                color: r.free ? 'var(--accent)' : 'var(--yellow)',
                background: r.free ? 'var(--accent-dim)' : 'rgba(255,209,102,0.08)',
                border: `1px solid ${r.free ? 'var(--accent-border)' : 'rgba(255,209,102,0.25)'}`,
              }}>
                {r.free ? '● Free' : '◆ Paid'}
              </span>

              {/* Arrow */}
              <span style={{ flexShrink: 0, color: 'var(--text-dimmer)', fontSize: '0.85rem' }}>↗</span>
            </a>
          );
        })}
      </div>

      <div style={{ marginTop: '1rem', fontSize: '0.72rem', color: 'var(--text-dimmer)', fontFamily: 'var(--font-mono)' }}>
        {visible.length} resource{visible.length !== 1 ? 's' : ''} · Links open in a new tab
      </div>
    </div>
  );
}

/* ── Helper: tag section ── */
function TagSection({ label, tags, variant }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dimmer)', marginBottom: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {label}
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {tags.map(t => <Tag key={t} variant={variant}>{t}</Tag>)}
      </div>
    </div>
  );
}
