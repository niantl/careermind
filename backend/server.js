/**
 * ============================================================
 * CareerMind — Express.js Backend Server
 * ============================================================
 * REST API exposing two core endpoints:
 *
 *   POST /api/infer         → Run inference engine (Mode A)
 *   GET  /api/careers       → Return all career frames (Mode B)
 *   GET  /api/careers/:name → Return a single career frame
 *   GET  /api/rules         → Return all rules (for display)
 *   GET  /api/health        → Health check
 * ============================================================
 */

const express = require("express");
const cors = require("cors");
const { runInference } = require("./inferenceEngine");
const { CAREER_FRAMES } = require("./knowledgeBase");
const { RULE_BASE } = require("./ruleBase");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

/* ─────────────────────────────────────────────────────────
   GET /api/health
   Simple health check
   ───────────────────────────────────────────────────────── */
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "CareerMind AI Expert System is running",
    careersLoaded: Object.keys(CAREER_FRAMES).length,
    rulesLoaded: RULE_BASE.length,
    timestamp: new Date().toISOString(),
  });
});

/* ─────────────────────────────────────────────────────────
   GET /api/careers
   Returns all 16 career frames (used by Mode B explorer)
   ───────────────────────────────────────────────────────── */
app.get("/api/careers", (_req, res) => {
  const careers = Object.entries(CAREER_FRAMES).map(([name, frame]) => ({
    name,
    ...frame,
  }));
  res.json({ careers, total: careers.length });
});

/* ─────────────────────────────────────────────────────────
   GET /api/careers/:name
   Returns a single career frame by name
   ───────────────────────────────────────────────────────── */
app.get("/api/careers/:name", (req, res) => {
  const name = decodeURIComponent(req.params.name);
  const frame = CAREER_FRAMES[name];
  if (!frame) {
    return res.status(404).json({ error: `Career '${name}' not found` });
  }
  res.json({ name, ...frame });
});

/* ─────────────────────────────────────────────────────────
   GET /api/rules
   Returns all IF-THEN rules (for UI display / education)
   ───────────────────────────────────────────────────────── */
app.get("/api/rules", (_req, res) => {
  res.json({ rules: RULE_BASE, total: RULE_BASE.length });
});

/* ─────────────────────────────────────────────────────────
   POST /api/infer
   Main inference endpoint (Mode A: Skills → Career)

   Request body:
   {
     interests: string[],   // e.g. ["coding", "data"]
     skills:    string[],   // e.g. ["programming", "mathematics"]
     subjects:  { [subject: string]: number }  // 1–5 rating
   }

   Response:
   {
     recommendations: CareerRecommendation[],
     fcLog:  LogEntry[],
     bcLog:  LogEntry[],
     bcAccepted: string[],
     bcRejected: { career, reason }[],
     totalRulesEvaluated: number,
     totalCareersChecked: number
   }
   ───────────────────────────────────────────────────────── */
app.post("/api/infer", (req, res) => {
  try {
    const { interests, skills, subjects } = req.body;

    // Validate
    if (!interests || !skills) {
      return res.status(400).json({
        error: "Request must include 'interests' and 'skills' arrays",
      });
    }
    if (!Array.isArray(interests) || !Array.isArray(skills)) {
      return res.status(400).json({
        error: "'interests' and 'skills' must be arrays",
      });
    }

    const profile = {
      interests,
      skills,
      subjects: subjects || {},
    };

    const result = runInference(profile);
    res.json(result);
  } catch (err) {
    console.error("Inference error:", err);
    res.status(500).json({ error: "Inference engine error: " + err.message });
  }
});

/* ─────────────────────────────────────────────────────────
   GET /api/fields
   Returns unique career fields (for Mode B filter pills)
   ───────────────────────────────────────────────────────── */
app.get("/api/fields", (_req, res) => {
  const fields = [...new Set(Object.values(CAREER_FRAMES).map((f) => f.field))].sort();
  res.json({ fields });
});

/* ─────────────────────────────────────────────────────────
   404 handler
   ───────────────────────────────────────────────────────── */
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

/* ─────────────────────────────────────────────────────────
   Start server
   ───────────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🚀 CareerMind Backend running on http://localhost:${PORT}`);
  console.log(`   Careers loaded : ${Object.keys(CAREER_FRAMES).length}`);
  console.log(`   Rules loaded   : ${RULE_BASE.length}`);
  console.log(`   Endpoints:`);
  console.log(`     GET  /api/health`);
  console.log(`     GET  /api/careers`);
  console.log(`     GET  /api/careers/:name`);
  console.log(`     GET  /api/rules`);
  console.log(`     GET  /api/fields`);
  console.log(`     POST /api/infer\n`);
});

module.exports = app;
