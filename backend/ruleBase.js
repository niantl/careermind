/**
 * ============================================================
 * RULE BASE — IF-THEN Rules
 * ============================================================
 * Rules are stored SEPARATELY from the knowledge base frames.
 * This is a key principle of expert systems: the rule base
 * and the knowledge base are decoupled modules.
 *
 * Each rule follows the IF-THEN format:
 *   IF  <conditions>  THEN  <conclusion>
 *
 * Conditions check two things:
 *   - interests: user's selected interest areas
 *   - skills:    user's selected skill areas
 *
 * The Inference Engine (inferenceEngine.js) uses these rules
 * for both Forward Chaining and Backward Chaining.
 * ============================================================
 */

const RULE_BASE = [
  // ── Software Engineer ──
  {
    id: "R01", career: "Software Engineer",
    conditions: { interests: ["coding"], skills: ["programming"] },
    description: "IF interest=coding AND skill=programming → Software Engineer",
  },
  {
    id: "R02", career: "Software Engineer",
    conditions: { interests: ["technology"], skills: ["programming", "problem-solving"] },
    description: "IF interest=technology AND skill=programming+problem-solving → Software Engineer",
  },
  {
    id: "R03", career: "Software Engineer",
    conditions: { interests: ["gaming", "coding"], skills: ["algorithms"] },
    description: "IF interest=gaming+coding AND skill=algorithms → Software Engineer",
  },

  // ── Data Scientist ──
  {
    id: "R04", career: "Data Scientist",
    conditions: { interests: ["data"], skills: ["mathematics", "programming"] },
    description: "IF interest=data AND skill=mathematics+programming → Data Scientist",
  },
  {
    id: "R05", career: "Data Scientist",
    conditions: { interests: ["research", "data"], skills: ["statistics"] },
    description: "IF interest=research+data AND skill=statistics → Data Scientist",
  },
  {
    id: "R06", career: "Data Scientist",
    conditions: { interests: ["finance", "data"], skills: ["mathematics", "statistics"] },
    description: "IF interest=finance+data AND skill=math+statistics → Data Scientist",
  },

  // ── AI/ML Engineer ──
  {
    id: "R07", career: "AI/ML Engineer",
    conditions: { interests: ["technology", "research"], skills: ["machine-learning", "programming"] },
    description: "IF interest=technology+research AND skill=ML+programming → AI/ML Engineer",
  },
  {
    id: "R08", career: "AI/ML Engineer",
    conditions: { interests: ["robotics"], skills: ["mathematics", "machine-learning"] },
    description: "IF interest=robotics AND skill=math+ML → AI/ML Engineer",
  },
  {
    id: "R09", career: "AI/ML Engineer",
    conditions: { interests: ["data", "technology"], skills: ["machine-learning", "mathematics"] },
    description: "IF interest=data+technology AND skill=ML+math → AI/ML Engineer",
  },

  // ── Doctor ──
  {
    id: "R10", career: "Doctor",
    conditions: { interests: ["helping-people", "biology"], skills: ["biology"] },
    description: "IF interest=helping-people+biology AND skill=biology → Doctor",
  },
  {
    id: "R11", career: "Doctor",
    conditions: { interests: ["science", "biology"], skills: ["chemistry", "biology"] },
    description: "IF interest=science+biology AND skill=chemistry+biology → Doctor",
  },
  {
    id: "R12", career: "Doctor",
    conditions: { interests: ["research", "helping-people"], skills: ["biology", "empathy"] },
    description: "IF interest=research+helping-people AND skill=biology+empathy → Doctor",
  },

  // ── Lawyer ──
  {
    id: "R13", career: "Lawyer",
    conditions: { interests: ["debating", "social-justice"], skills: ["communication"] },
    description: "IF interest=debating+social-justice AND skill=communication → Lawyer",
  },
  {
    id: "R14", career: "Lawyer",
    conditions: { interests: ["politics"], skills: ["critical-thinking", "communication"] },
    description: "IF interest=politics AND skill=critical-thinking+communication → Lawyer",
  },
  {
    id: "R15", career: "Lawyer",
    conditions: { interests: ["social-justice", "politics"], skills: ["writing", "research"] },
    description: "IF interest=social-justice+politics AND skill=writing+research → Lawyer",
  },

  // ── Graphic Designer ──
  {
    id: "R16", career: "Graphic Designer",
    conditions: { interests: ["art", "drawing"], skills: ["creativity", "design"] },
    description: "IF interest=art+drawing AND skill=creativity+design → Graphic Designer",
  },
  {
    id: "R17", career: "Graphic Designer",
    conditions: { interests: ["media", "art"], skills: ["art", "creativity"] },
    description: "IF interest=media+art AND skill=art+creativity → Graphic Designer",
  },

  // ── Chartered Accountant ──
  {
    id: "R18", career: "Chartered Accountant",
    conditions: { interests: ["finance", "economics"], skills: ["mathematics", "finance"] },
    description: "IF interest=finance+economics AND skill=math+finance → CA",
  },
  {
    id: "R19", career: "Chartered Accountant",
    conditions: { interests: ["business", "finance"], skills: ["critical-thinking", "mathematics"] },
    description: "IF interest=business+finance AND skill=critical-thinking+math → CA",
  },

  // ── UX Designer ──
  {
    id: "R20", career: "UX Designer",
    conditions: { interests: ["technology", "art"], skills: ["design", "creativity"] },
    description: "IF interest=technology+art AND skill=design+creativity → UX Designer",
  },
  {
    id: "R21", career: "UX Designer",
    conditions: { interests: ["psychology", "drawing"], skills: ["research", "design"] },
    description: "IF interest=psychology+drawing AND skill=research+design → UX Designer",
  },

  // ── Environmental Scientist ──
  {
    id: "R22", career: "Environmental Scientist",
    conditions: { interests: ["environment", "science"], skills: ["biology", "research"] },
    description: "IF interest=environment+science AND skill=biology+research → Environmental Scientist",
  },
  {
    id: "R23", career: "Environmental Scientist",
    conditions: { interests: ["environment", "biology"], skills: ["chemistry"] },
    description: "IF interest=environment+biology AND skill=chemistry → Environmental Scientist",
  },

  // ── Entrepreneur ──
  {
    id: "R24", career: "Entrepreneur",
    conditions: { interests: ["business", "technology"], skills: ["communication", "critical-thinking"] },
    description: "IF interest=business+technology AND skill=communication+critical-thinking → Entrepreneur",
  },
  {
    id: "R25", career: "Entrepreneur",
    conditions: { interests: ["finance", "business"], skills: ["creativity", "communication"] },
    description: "IF interest=finance+business AND skill=creativity+communication → Entrepreneur",
  },

  // ── Nurse ──
  {
    id: "R26", career: "Nurse",
    conditions: { interests: ["helping-people", "biology"], skills: ["empathy", "biology"] },
    description: "IF interest=helping-people+biology AND skill=empathy+biology → Nurse",
  },

  // ── Architect ──
  {
    id: "R27", career: "Architect",
    conditions: { interests: ["art", "drawing"], skills: ["design", "mathematics"] },
    description: "IF interest=art+drawing AND skill=design+math → Architect",
  },
  {
    id: "R28", career: "Architect",
    conditions: { interests: ["environment", "art"], skills: ["creativity", "design"] },
    description: "IF interest=environment+art AND skill=creativity+design → Architect",
  },

  // ── Teacher ──
  {
    id: "R29", career: "Teacher / Educator",
    conditions: { interests: ["helping-people", "research"], skills: ["communication", "empathy"] },
    description: "IF interest=helping-people+research AND skill=communication+empathy → Teacher",
  },
  {
    id: "R30", career: "Teacher / Educator",
    conditions: { interests: ["social-justice", "helping-people"], skills: ["communication", "creativity"] },
    description: "IF interest=social-justice+helping-people AND skill=communication+creativity → Teacher",
  },

  // ── Pharmacist ──
  {
    id: "R31", career: "Pharmacist",
    conditions: { interests: ["science", "biology"], skills: ["chemistry", "biology"] },
    description: "IF interest=science+biology AND skill=chemistry+biology → Pharmacist",
  },
  {
    id: "R32", career: "Pharmacist",
    conditions: { interests: ["research", "helping-people"], skills: ["chemistry", "critical-thinking"] },
    description: "IF interest=research+helping-people AND skill=chemistry+critical-thinking → Pharmacist",
  },

  // ── Journalist ──
  {
    id: "R33", career: "Journalist",
    conditions: { interests: ["media", "social-justice"], skills: ["writing", "communication"] },
    description: "IF interest=media+social-justice AND skill=writing+communication → Journalist",
  },
  {
    id: "R34", career: "Journalist",
    conditions: { interests: ["politics", "media"], skills: ["research", "writing"] },
    description: "IF interest=politics+media AND skill=research+writing → Journalist",
  },

  // ── Psychologist ──
  {
    id: "R35", career: "Psychologist",
    conditions: { interests: ["helping-people", "research"], skills: ["empathy", "communication"] },
    description: "IF interest=helping-people+research AND skill=empathy+communication → Psychologist",
  },
  {
    id: "R36", career: "Psychologist",
    conditions: { interests: ["social-justice", "research"], skills: ["research", "critical-thinking"] },
    description: "IF interest=social-justice+research AND skill=research+critical-thinking → Psychologist",
  },
];

module.exports = { RULE_BASE };
