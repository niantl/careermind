/**
 * ============================================================
 * INFERENCE ENGINE
 * ============================================================
 * The core AI reasoning module.
 * Contains two reasoning strategies:
 *
 * 1. FORWARD CHAINING (Data-Driven)
 *    Direction: Facts → Rules → Conclusions
 *    Start with what the user knows (interests, skills, subjects)
 *    Fire every matching rule → derive career conclusions
 *
 * 2. BACKWARD CHAINING with BACKTRACKING (Goal-Driven)
 *    Direction: Goal → Rules → Verification
 *    Start with a career goal → try to prove it is valid
 *    by checking all its conditions recursively.
 *    If a condition fails → BACKTRACK → try next rule/goal.
 *
 * EXPLAINABLE AI:
 *    Both methods produce a detailed log of every step,
 *    which rules fired, which goals were accepted/rejected,
 *    and which backtrack steps were taken.
 * ============================================================
 */

const { CAREER_FRAMES } = require("./knowledgeBase");
const { RULE_BASE } = require("./ruleBase");

/* ──────────────────────────────────────────────────────────
   FORWARD CHAINING
   Algorithm:
     1. Convert user profile into a working-memory fact set
     2. For each rule in RULE_BASE:
        - Check if ALL conditions match the fact set
        - If YES → rule fires → increment career score
     3. Also do direct frame-slot matching for bonus scoring
     4. Return ranked career list with fired rules + log
   ────────────────────────────────────────────────────────── */
function forwardChain(profile) {
  const log = [];
  const scores = {};

  // Initialise score objects
  for (const career of Object.keys(CAREER_FRAMES)) {
    scores[career] = { score: 0, matchedRules: [], matchedConditions: 0, totalConditions: 0 };
  }

  log.push({ type: "info", text: "=== FORWARD CHAINING: DATA → CONCLUSION ===" });
  log.push({ type: "info", text: `Facts loaded: interests=[${[...profile.interests].join(", ")}]` });
  log.push({ type: "info", text: `Facts loaded: skills=[${[...profile.skills].join(", ")}]` });

  const strongSubjects = Object.entries(profile.subjects)
    .filter(([, v]) => v >= 3)
    .map(([k]) => k);
  log.push({ type: "info", text: `Facts loaded: strong-subjects=[${strongSubjects.join(", ")}]` });
  log.push({ type: "info", text: "--- Firing Rules ---" });

  // Evaluate every rule
  for (const rule of RULE_BASE) {
    log.push({ type: "goal", text: `Evaluating ${rule.id}: ${rule.description}` });

    const rInterests = rule.conditions.interests || [];
    const rSkills = rule.conditions.skills || [];
    let condMet = 0;
    const condTotal = rInterests.length + rSkills.length;

    for (const ri of rInterests) {
      if (profile.interests.has(ri)) {
        log.push({ type: "ok", text: `  ✓ interest '${ri}' satisfied`, indent: true });
        condMet++;
      } else {
        log.push({ type: "fail", text: `  ✗ interest '${ri}' NOT in profile`, indent: true });
      }
    }

    for (const rs of rSkills) {
      if (profile.skills.has(rs)) {
        log.push({ type: "ok", text: `  ✓ skill '${rs}' satisfied`, indent: true });
        condMet++;
      } else {
        log.push({ type: "fail", text: `  ✗ skill '${rs}' NOT in profile`, indent: true });
      }
    }

    if (condMet === condTotal && condTotal > 0) {
      log.push({ type: "match", text: `  ★ RULE ${rule.id} FIRED → ${rule.career}` });
      scores[rule.career].matchedRules.push(rule.id);
      scores[rule.career].score += condMet;
    } else {
      log.push({ type: "info", text: `  Rule ${rule.id} not fired (${condMet}/${condTotal} met)` });
    }

    scores[rule.career].matchedConditions += condMet;
    scores[rule.career].totalConditions += condTotal;
  }

  // Bonus: direct frame slot matching
  log.push({ type: "info", text: "--- Frame Slot Matching (Bonus Pass) ---" });
  for (const [career, frame] of Object.entries(CAREER_FRAMES)) {
    let bonus = 0;
    for (const fi of frame.interests) if (profile.interests.has(fi)) bonus++;
    for (const fs of frame.skills) if (profile.skills.has(fs)) bonus++;
    for (const fj of frame.subjects) {
      if (profile.subjects[fj] && profile.subjects[fj] >= 3) bonus += 0.5;
    }
    if (bonus > 0) {
      log.push({ type: "ok", text: `Frame '${career}': +${bonus.toFixed(1)} bonus from slot match` });
      scores[career].score += bonus * 0.4;
    }
  }

  const ranked = Object.entries(scores)
    .filter(([, v]) => v.score > 0)
    .sort((a, b) => b[1].score - a[1].score);

  log.push({ type: "match", text: `=== FORWARD CHAIN COMPLETE. ${ranked.length} careers identified ===` });

  return { log, scores, ranked };
}

/* ──────────────────────────────────────────────────────────
   BACKWARD CHAINING with BACKTRACKING
   Algorithm:
     1. Take each career as a GOAL to prove
     2. Find all rules whose conclusion = that career
     3. For each rule, try to prove ALL its conditions:
        - If a condition fails → LOG the failure
        - BACKTRACK → try the next rule for this career
     4. If ALL rules fail → fall back to frame-slot proof
     5. If frame proof also fails → GOAL REJECTED
   ────────────────────────────────────────────────────────── */
function backwardChain(profile, rankedCareers) {
  const log = [];
  const accepted = [];
  const rejected = [];

  log.push({ type: "info", text: "=== BACKWARD CHAINING: GOAL → VALIDATION ===" });
  log.push({ type: "info", text: "Each career is a hypothesis. We verify conditions recursively." });
  log.push({ type: "info", text: "On failure, we backtrack and try the next available rule." });
  log.push({ type: "info", text: "--- Starting goal-directed search ---" });

  const allCareers = [
    ...rankedCareers.map(([c]) => c),
    ...Object.keys(CAREER_FRAMES).filter((c) => !rankedCareers.some(([rc]) => rc === c)),
  ];

  for (const career of allCareers) {
    const frame = CAREER_FRAMES[career];
    log.push({ type: "goal", text: `\n◎ GOAL: Prove "${career}"` });

    const result = _proveGoal(career, frame, profile, log, 0);

    if (result.proved) {
      log.push({ type: "match", text: `✓ GOAL "${career}" PROVED (via ${result.via})` });
      accepted.push(career);
    } else {
      log.push({
        type: "backtrack",
        text: `↩ BACKTRACK: "${career}" FAILED — ${result.failReason}`,
      });
      rejected.push({ career, reason: result.failReason });
    }
  }

  log.push({ type: "match", text: "\n=== BACKWARD CHAIN COMPLETE ===" });
  log.push({ type: "ok", text: `Accepted (${accepted.length}): [${accepted.join(", ")}]` });
  log.push({ type: "fail", text: `Rejected (${rejected.length}): [${rejected.map((r) => r.career).join(", ")}]` });

  return { log, accepted, rejected };
}

/* ──────────────────────────────────────────────────────────
   _proveGoal — Recursive goal-proving with backtracking
   This is the core backtracking function.
   ────────────────────────────────────────────────────────── */
function _proveGoal(career, frame, profile, log, depth) {
  const pad = "  ".repeat(depth + 1);
  const relevantRules = RULE_BASE.filter((r) => r.career === career);

  if (relevantRules.length === 0) {
    log.push({ type: "info", text: `${pad}No rules for "${career}" — trying frame proof` });
    return _proveByFrame(career, frame, profile, log, pad);
  }

  for (const rule of relevantRules) {
    log.push({ type: "info", text: `${pad}Trying rule ${rule.id} to prove "${career}"` });

    let allOk = true;
    const failed = [];

    for (const ri of rule.conditions.interests || []) {
      if (!profile.interests.has(ri)) {
        log.push({ type: "fail", text: `${pad}  ✗ Sub-goal: interest='${ri}' FAILS` });
        allOk = false;
        failed.push(`interest='${ri}'`);
      } else {
        log.push({ type: "ok", text: `${pad}  ✓ Sub-goal: interest='${ri}' OK` });
      }
    }

    for (const rs of rule.conditions.skills || []) {
      if (!profile.skills.has(rs)) {
        log.push({ type: "fail", text: `${pad}  ✗ Sub-goal: skill='${rs}' FAILS` });
        allOk = false;
        failed.push(`skill='${rs}'`);
      } else {
        log.push({ type: "ok", text: `${pad}  ✓ Sub-goal: skill='${rs}' OK` });
      }
    }

    if (allOk) {
      log.push({ type: "ok", text: `${pad}✓ Rule ${rule.id} fully proved "${career}"` });
      return { proved: true, via: `rule ${rule.id}` };
    } else {
      log.push({
        type: "backtrack",
        text: `${pad}↩ Rule ${rule.id} FAILED [${failed.join(", ")}] → backtracking to next rule`,
      });
    }
  }

  // All rules failed → try frame-level proof
  log.push({ type: "info", text: `${pad}All rules exhausted → attempting frame-level proof` });
  return _proveByFrame(career, frame, profile, log, pad);
}

/* ──────────────────────────────────────────────────────────
   _proveByFrame — Fallback proof via direct frame slot check
   ────────────────────────────────────────────────────────── */
function _proveByFrame(career, frame, profile, log, pad) {
  let matched = 0;
  let total = 0;
  const failedSlots = [];
  let hasInterestMatch = false;
  let hasSkillMatch = false;

  for (const fi of frame.interests) {
    total++;
    if (profile.interests.has(fi)) {
      matched++;
      hasInterestMatch = true;
      log.push({ type: "ok", text: `${pad}  ✓ Frame slot interests['${fi}'] matched` });
    } else {
      log.push({ type: "fail", text: `${pad}  ✗ Frame slot interests['${fi}'] missing` });
      failedSlots.push(fi);
    }
  }

  for (const fs of frame.skills) {
    total++;
    if (profile.skills.has(fs)) {
      matched++;
      hasSkillMatch = true;
      log.push({ type: "ok", text: `${pad}  ✓ Frame slot skills['${fs}'] matched` });
    } else {
      log.push({ type: "fail", text: `${pad}  ✗ Frame slot skills['${fs}'] missing` });
      failedSlots.push(fs);
    }
  }

  const ratio = total > 0 ? matched / total : 0;

  if (hasInterestMatch && hasSkillMatch && ratio >= 0.35) {
    return { proved: true, via: "frame-slot match" };
  }

  return {
    proved: false,
    failReason:
      failedSlots.length > 0
        ? `missing slots: ${failedSlots.slice(0, 3).join(", ")}`
        : "insufficient overlap with career frame",
  };
}

/* ──────────────────────────────────────────────────────────
   CONFIDENCE SCORE
   Combines: frame slot overlap + rule firing bonus
   ────────────────────────────────────────────────────────── */
function computeConfidence(career, profile, fcScores) {
  const frame = CAREER_FRAMES[career];
  let total = frame.skills.length + frame.interests.length + frame.subjects.length;
  let matched = 0;

  for (const fi of frame.interests) if (profile.interests.has(fi)) matched++;
  for (const fs of frame.skills) if (profile.skills.has(fs)) matched++;
  for (const fj of frame.subjects) {
    if (profile.subjects[fj] && profile.subjects[fj] >= 3) matched++;
  }

  const base = total > 0 ? (matched / total) * 100 : 0;
  const bonus = Math.min((fcScores[career]?.score || 0) * 4, 30);
  return Math.min(Math.round(base + bonus), 99);
}

/* ──────────────────────────────────────────────────────────
   SKILL GAP ANALYSIS
   Shows what skills/interests the user is missing
   for each recommended career
   ────────────────────────────────────────────────────────── */
function computeSkillGap(career, profile) {
  const frame = CAREER_FRAMES[career];
  const missingSkills = frame.skills.filter((s) => !profile.skills.has(s));
  const missingInterests = frame.interests.filter((i) => !profile.interests.has(i));
  const missingSubjects = frame.subjects.filter(
    (s) => !profile.subjects[s] || profile.subjects[s] < 3
  );
  return { missingSkills, missingInterests, missingSubjects };
}

/* ──────────────────────────────────────────────────────────
   MAIN ENTRY POINT
   Called by the Express route with the user profile.
   Runs full inference and returns structured results.
   ────────────────────────────────────────────────────────── */
function runInference(rawProfile) {
  // Normalise profile
  const profile = {
    interests: new Set(rawProfile.interests || []),
    skills: new Set(rawProfile.skills || []),
    subjects: rawProfile.subjects || {},
  };

  // Step 1: Forward Chaining
  const fcResult = forwardChain(profile);

  // Step 2: Backward Chaining
  const bcResult = backwardChain(profile, fcResult.ranked);

  // Step 3: Build final top-3 list
  const fcNames = fcResult.ranked.map(([c]) => c);
  const bcSet = new Set(bcResult.accepted);
  let finalCareers = [];

  // Priority: BC-accepted in FC rank order
  for (const c of fcNames) {
    if (bcSet.has(c)) finalCareers.push(c);
    if (finalCareers.length === 3) break;
  }
  // Fill with remaining FC ranked
  if (finalCareers.length < 3) {
    for (const c of fcNames) {
      if (!finalCareers.includes(c)) finalCareers.push(c);
      if (finalCareers.length === 3) break;
    }
  }
  // Fallback
  if (finalCareers.length === 0) {
    finalCareers = ["Software Engineer", "Graphic Designer", "Entrepreneur"];
  }

  // Step 4: Compute confidence + skill gap for each
  const recommendations = finalCareers.slice(0, 3).map((career, idx) => ({
    rank: idx + 1,
    career,
    frame: CAREER_FRAMES[career],
    confidence: computeConfidence(career, profile, fcResult.scores),
    matchedRules: fcResult.scores[career]?.matchedRules || [],
    skillGap: computeSkillGap(career, profile),
  }));

  return {
    recommendations,
    fcLog: fcResult.log,
    bcLog: bcResult.log,
    bcAccepted: bcResult.accepted,
    bcRejected: bcResult.rejected,
    totalRulesEvaluated: RULE_BASE.length,
    totalCareersChecked: Object.keys(CAREER_FRAMES).length,
  };
}

module.exports = { runInference, CAREER_FRAMES, RULE_BASE };
