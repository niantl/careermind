# CareerMind — AI Expert System for Career Guidance

A full-stack web application demonstrating core Artificial Intelligence concepts:
**Frames (Knowledge Representation)**, **Rule-Based Systems**, **Forward Chaining**, and **Backward Chaining with Backtracking**.

---

## Project Structure

```
careermind/
├── backend/
│   ├── server.js            ← Express REST API server
│   ├── knowledgeBase.js     ← 16 Career Frames (Knowledge Representation)
│   ├── ruleBase.js          ← 36 IF-THEN Rules (Rule-Based System)
│   ├── inferenceEngine.js   ← Forward + Backward Chaining logic
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.jsx              ← Root component, view routing
    │   ├── index.js             ← React entry point
    │   ├── index.css            ← Global styles
    │   ├── api.js               ← Axios API service layer
    │   ├── components/
    │   │   └── UI.jsx           ← Shared UI components
    │   ├── data/
    │   │   └── questionnaire.js ← Interests, skills, subjects options
    │   └── pages/
    │       ├── Home.jsx                  ← Mode selection screen
    │       ├── StepInterests.jsx         ← Mode A Step 1
    │       ├── StepSkills.jsx            ← Mode A Step 2
    │       ├── StepSubjectsReview.jsx    ← Mode A Steps 3 & 4
    │       ├── Results.jsx               ← Mode A Results
    │       └── CareerExplorer.jsx        ← Mode B Explorer
    └── package.json
```

---

## How to Run Locally

### Step 1 — Install dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2 — Start the backend

```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

You should see:
```
🚀 CareerMind Backend running on http://localhost:5000
   Careers loaded : 16
   Rules loaded   : 36
```

### Step 3 — Start the frontend

```bash
cd frontend
npm start
# React app runs on http://localhost:3000
```

Open **http://localhost:3000** in your browser.

---

## API Endpoints

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/api/health`         | Health check                         |
| GET    | `/api/careers`        | Get all 16 career frames (Mode B)    |
| GET    | `/api/careers/:name`  | Get a single career frame            |
| GET    | `/api/rules`          | Get all 36 IF-THEN rules             |
| GET    | `/api/fields`         | Get unique career fields             |
| POST   | `/api/infer`          | Run inference engine (Mode A)        |

### POST `/api/infer` — Request Body
```json
{
  "interests": ["coding", "data", "technology"],
  "skills":    ["programming", "mathematics"],
  "subjects":  { "mathematics": 5, "computer science": 4 }
}
```

---

## AI Concepts Implemented

### 1. Frames (Knowledge Representation) — `knowledgeBase.js`
Each career is a **Frame** — a structured AI knowledge representation unit with named **slots**:
- `skills[]` — required skill areas
- `interests[]` — matching interest areas
- `subjects[]` — academic subjects that align
- `tools[]` — industry tools
- `certifications[]` — recommended certifications
- `salary`, `demand`, `duration`, `description`
- `roadmap[]` — step-by-step path

### 2. Rule-Based System — `ruleBase.js`
36 **IF-THEN rules** stored separately from the knowledge base:
```
Rule R01: IF interest=coding AND skill=programming → Software Engineer
Rule R04: IF interest=data AND skill=mathematics+programming → Data Scientist
Rule R10: IF interest=helping-people+biology AND skill=biology → Doctor
```

### 3. Forward Chaining — `inferenceEngine.js → forwardChain()`
**Data-driven reasoning:**
1. User profile is loaded as a **working memory fact set**
2. Every rule is evaluated against the facts
3. Matching rules **fire** → career scores accumulate
4. Frame-slot bonus matching adds further weight
5. Careers are ranked by total score

### 4. Backward Chaining with Backtracking — `inferenceEngine.js → backwardChain()`
**Goal-driven reasoning:**
1. Each career is treated as a **hypothesis/goal** to prove
2. For each goal, relevant rules are tried in sequence
3. Each rule's conditions are verified as **sub-goals**
4. If any sub-goal fails → **BACKTRACK** → try next rule
5. If all rules fail → fall back to frame-slot proof
6. If frame proof also fails → goal **rejected**

### 5. Explainable AI
Both inference methods produce detailed step-by-step logs:
- Which rules fired (Forward Chaining)
- Which goals were tested, proved, or rejected (Backward Chaining)
- Which backtrack steps were taken and why

---

## Two Application Modes

### Mode A — Skills → Career
1. User selects **interests** (maps to `interests[]` slot)
2. User selects **skills** (maps to `skills[]` slot)
3. User rates **academic subjects** (maps to `subjects[]` slot)
4. Inference engine runs → top 3 careers recommended with:
   - Confidence scores
   - Matched rules
   - Forward/backward chaining explanation
   - Skill gap analysis
   - Step-by-step roadmap

### Mode B — Career → Skills
1. User browses and selects a career
2. Instantly sees the full AI frame:
   - Required skills, tools, subjects, certifications
   - Demand, salary, duration stats
   - Step-by-step roadmap
   - Raw AI frame (Knowledge Representation view)

---

## Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React 18, Axios             |
| Backend   | Node.js, Express.js         |
| Data      | JSON (Knowledge Base)       |
| Styling   | CSS-in-JS (inline styles)   |
| Fonts     | Syne, DM Mono, Cabinet Grotesk |

---

## For Viva / Academic Evaluation

**Q: Where are the Frames?**
→ `backend/knowledgeBase.js` — Each key in `CAREER_FRAMES` is a Frame with Slots.

**Q: Where are the Rules?**
→ `backend/ruleBase.js` — `RULE_BASE` array of IF-THEN rule objects.

**Q: Where is Forward Chaining?**
→ `backend/inferenceEngine.js` → `forwardChain()` function.

**Q: Where is Backward Chaining?**
→ `backend/inferenceEngine.js` → `backwardChain()` + `_proveGoal()` functions.

**Q: Where is Backtracking?**
→ `_proveGoal()` — when a rule's conditions fail, it loops to the next rule (backtrack). If all rules fail, it tries frame-slot proof. If that also fails, the goal is rejected with a reason logged.
