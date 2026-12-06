import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const PptxGenJS = require('pptxgenjs');

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 inches (16:9)
pptx.author = '[INSERT YOUR FULL NAME]';
pptx.company = 'Spectov Hackathon - Web Development (SNH-WD-02)';
pptx.subject = 'MorphAI - WebMorph: Interfaces That Reconfigure Around User Intent';
pptx.title = 'MorphAI - WebMorph | Spectov Hackathon Submission';

const C = {
  bg: '060913',
  surface: '0B1120',
  surfaceAlt: '111A2E',
  border: '1E293B',
  borderAccent: '3B82F6',
  blue: '3B82F6',
  blueSoft: '60A5FA',
  violet: '8B5CF6',
  violetSoft: 'A78BFA',
  emerald: '10B981',
  emeraldSoft: '34D399',
  amber: 'F59E0B',
  red: 'EF4444',
  white: 'F8FAFC',
  text: 'CBD5E1',
  muted: '94A3B8',
};

const FONT = 'Segoe UI';
const TOTAL_SLIDES = 14;

function styleBaseSlide(slide, slideNum, sectionLabel, title, subtitle) {
  slide.background = { color: C.bg };

  // Subtle top accent bar
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.06,
    fill: { color: C.blue },
    line: { color: C.blue, width: 0 },
  });

  // Section pill
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.6,
    y: 0.32,
    w: 4.3,
    h: 0.32,
    rectRadius: 0.06,
    fill: { color: '111C35' },
    line: { color: '2563EB', width: 0.75 },
  });
  slide.addText(sectionLabel, {
    x: 0.72,
    y: 0.34,
    w: 4.1,
    h: 0.28,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.blueSoft,
    valign: 'middle',
  });

  // Slide Title
  slide.addText(title, {
    x: 0.6,
    y: 0.74,
    w: 12.1,
    h: 0.5,
    fontFace: FONT,
    fontSize: 24,
    bold: true,
    color: C.white,
  });

  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.6,
      y: 1.24,
      w: 12.1,
      h: 0.34,
      fontFace: FONT,
      fontSize: 12,
      color: C.muted,
    });
  }

  // Footer
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6,
    y: 7.05,
    w: 12.13,
    h: 0.012,
    fill: { color: C.border },
    line: { color: C.border, width: 0 },
  });
  slide.addText('MorphAI – WebMorph  |  Spectov Hackathon (SNH-WD-02)  |  Individual Submission', {
    x: 0.6,
    y: 7.12,
    w: 9.5,
    h: 0.25,
    fontFace: FONT,
    fontSize: 9.5,
    color: C.muted,
  });
  slide.addText(`${slideNum} / ${TOTAL_SLIDES}`, {
    x: 11.5,
    y: 7.12,
    w: 1.23,
    h: 0.25,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.blueSoft,
    align: 'right',
  });
}

function addCard(slide, { x, y, w, h, title, titleColor = C.white, borderColor = C.border, fillColor = C.surface }) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fillColor },
    line: { color: borderColor, width: 1 },
  });
  if (title) {
    slide.addText(title, {
      x: x + 0.22,
      y: y + 0.16,
      w: w - 0.44,
      h: 0.32,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: titleColor,
    });
  }
}

function addBullets(slide, items, { x, y, w, h, fontSize = 11.5, color = C.text, spaceAfter = 6 }) {
  const runs = items.map((item, idx) => ({
    text: item,
    options: {
      bullet: true,
      color,
      fontSize,
      fontFace: FONT,
      paraSpaceAfter: idx === items.length - 1 ? 0 : spaceAfter,
      breakLine: idx < items.length - 1,
    },
  }));
  slide.addText(runs, { x, y, w, h, valign: 'top' });
}

// ============================================================================
// SLIDE 1 — SECTION 01: BASIC INFORMATION
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.bg };

  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: C.blue },
    line: { color: C.blue, width: 0 },
  });

  // Top Event Badge
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 0.65,
    w: 5.5,
    h: 0.38,
    rectRadius: 0.08,
    fill: { color: '111C35' },
    line: { color: C.blue, width: 1 },
  });
  s.addText('SECTION 01  •  SPECTOV HACKATHON  •  SNH-WD-02', {
    x: 0.85,
    y: 0.69,
    w: 5.2,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.blueSoft,
    valign: 'middle',
  });

  // Main Title & Tagline
  s.addText('MorphAI – WebMorph', {
    x: 0.7,
    y: 1.32,
    w: 7.2,
    h: 0.85,
    fontFace: FONT,
    fontSize: 42,
    bold: true,
    color: C.white,
  });

  s.addText('Your Intent. Your Interface. Your Workflow.', {
    x: 0.7,
    y: 2.18,
    w: 7.1,
    h: 0.45,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.violetSoft,
  });

  s.addText(
    'Official Problem Statement: WebMorph — Interfaces That Reconfigure Around User Intent',
    {
      x: 0.7,
      y: 2.74,
      w: 7.1,
      h: 0.6,
      fontFace: FONT,
      fontSize: 13,
      color: C.text,
    }
  );

  // Participant & Track Info Card
  addCard(s, {
    x: 0.7,
    y: 3.7,
    w: 7.0,
    h: 2.95,
    title: 'PARTICIPANT & SUBMISSION DETAILS',
    titleColor: C.blueSoft,
    borderColor: C.borderAccent,
  });

  const infoRows = [
    ['Full Name', '[INSERT YOUR FULL NAME]'],
    ['Track Name', 'Web Development'],
    ['Project ID', 'SNH-WD-02'],
    ['Project Title', 'MorphAI – WebMorph'],
    ['Submission Type', 'Individual Hackathon Project'],
    ['Event', 'Spectov Hackathon'],
  ];

  s.addTable(
    infoRows.map(([k, v]) => [
      { text: k, options: { bold: true, color: C.muted, fill: { color: C.surfaceAlt } } },
      { text: v, options: { bold: k === 'Project Title', color: C.white, fill: { color: C.surface } } },
    ]),
    {
      x: 0.92,
      y: 4.18,
      w: 6.56,
      colW: [2.1, 4.46],
      fontFace: FONT,
      fontSize: 11.5,
      border: { type: 'solid', color: C.border, pt: 0.75 },
      margin: [5, 8, 5, 8],
    }
  );

  // Right-side Conceptual Adaptive UI Illustration
  addCard(s, {
    x: 8.05,
    y: 0.7,
    w: 4.6,
    h: 5.95,
    title: 'ADAPTIVE INTERFACE CONCEPT',
    titleColor: C.violetSoft,
    borderColor: C.violet,
    fillColor: C.surface,
  });

  const blocks = [
    { label: 'Natural Language Objective', sub: '"Investigate today\'s failed transactions."', color: '172554', border: C.blue },
    { label: 'Intent + Priority Engine', sub: 'Scores 32 widgets • Confidence 94%', color: '1E1B4B', border: C.violet },
    { label: 'Reconstructed Layout', sub: 'KPIs → Table → Root Causes → Fix', color: '064E3B', border: C.emerald },
    { label: 'Dynamic Nav & Workflow', sub: '5 Task Steps + LocalStorage Learning', color: '1E293B', border: C.blueSoft },
  ];

  blocks.forEach((b, i) => {
    const by = 1.32 + i * 1.32;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 8.32,
      y: by,
      w: 4.06,
      h: 0.95,
      rectRadius: 0.08,
      fill: { color: b.color },
      line: { color: b.border, width: 1 },
    });
    s.addText(b.label, {
      x: 8.48,
      y: by + 0.12,
      w: 3.74,
      h: 0.3,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: C.white,
    });
    s.addText(b.sub, {
      x: 8.48,
      y: by + 0.46,
      w: 3.74,
      h: 0.32,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.text,
    });
    if (i < blocks.length - 1) {
      s.addShape(pptx.ShapeType.downArrow, {
        x: 10.2,
        y: by + 0.99,
        w: 0.28,
        h: 0.28,
        fill: { color: C.blueSoft },
        line: { color: C.blueSoft, width: 0 },
      });
    }
  });
}

// ============================================================================
// SLIDE 2 — SECTION 02: PROBLEM STATEMENT
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    2,
    'SECTION 02 • PROBLEM & CONTEXT',
    'The Problem with Static Web Interfaces',
    'Most web applications force users to adapt to fixed menus, static layouts, and uniform dashboards.'
  );

  // Left: Current Limitation
  addCard(s, {
    x: 0.6,
    y: 1.78,
    w: 5.9,
    h: 4.9,
    title: 'Traditional Static & Responsive Design',
    titleColor: C.amber,
    borderColor: C.amber,
  });

  addBullets(
    s,
    [
      'Fixed navigation menus and static page hierarchies regardless of user goal.',
      'Traditional responsive CSS only resizes or stacks boxes by viewport width.',
      'All widgets remain visible with equal visual weight even when irrelevant.',
      'Users manually hunt across tabs, filters, and reports to complete one task.',
      'No awareness of urgency, interaction history, or accessibility needs.',
    ],
    { x: 0.85, y: 2.35, w: 5.4, h: 3.9, fontSize: 12.5, spaceAfter: 12 }
  );

  // Right: What Ideal Interfaces Depend On
  addCard(s, {
    x: 6.8,
    y: 1.78,
    w: 5.93,
    h: 4.9,
    title: 'What an Optimal Interface Actually Depends On',
    titleColor: C.blueSoft,
    borderColor: C.blue,
  });

  const factors = [
    ['User Task & Objective', 'What the user wants to solve right now (investigate, report, triage).'],
    ['Device & Screen Space', 'Desktop multi-column depth vs focused mobile single-column clarity.'],
    ['Task Urgency', 'Critical alerts and remediation actions must rise above routine metrics.'],
    ['User Workflow', 'Sequential guidance instead of disconnected charts and tables.'],
    ['Interaction History', 'Widgets the user pins, hides, or prioritizes over time.'],
    ['Accessibility Needs', 'Large text, high contrast, reduced motion, and simplified layouts.'],
  ];

  factors.forEach(([head, desc], idx) => {
    const fy = 2.32 + idx * 0.7;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.05,
      y: fy,
      w: 5.42,
      h: 0.58,
      rectRadius: 0.06,
      fill: { color: C.surfaceAlt },
      line: { color: C.border, width: 0.75 },
    });
    s.addText(head, {
      x: 7.2,
      y: fy + 0.06,
      w: 2.0,
      h: 0.44,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.blueSoft,
      valign: 'middle',
    });
    s.addText(desc, {
      x: 9.15,
      y: fy + 0.06,
      w: 3.22,
      h: 0.46,
      fontFace: FONT,
      fontSize: 10,
      color: C.text,
      valign: 'middle',
    });
  });
}

// ============================================================================
// SLIDE 3 — SECTION 02: TARGET USERS, RELEVANCE & MAPPED CHALLENGE
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    3,
    'SECTION 02 • PROBLEM & CONTEXT',
    'Target Users, Operational Impact & Challenge Mapping',
    'Connecting everyday SaaS usability bottlenecks directly to Spectov Challenge SNH-WD-02.'
  );

  // Target Users
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.9,
    h: 3.15,
    title: 'Target Users & Stakeholders',
    titleColor: C.blueSoft,
  });
  addBullets(
    s,
    [
      'Operations Teams — triaging payment failures and live SLA incidents.',
      'Business & Revenue Analysts — building monthly sales and regional reports.',
      'Customer Success & Data Analysts — tracking retention cohorts and churn risk.',
      'Dashboard Users & Professionals — needing focused, low-friction workspaces.',
    ],
    { x: 0.85, y: 2.28, w: 5.4, h: 2.4, fontSize: 11.5, spaceAfter: 8 }
  );

  // Why This Problem Matters
  addCard(s, {
    x: 6.8,
    y: 1.75,
    w: 5.93,
    h: 3.15,
    title: 'Why This Problem Matters',
    titleColor: C.violetSoft,
  });
  addBullets(
    s,
    [
      'Excess irrelevant information increases cognitive load during urgent work.',
      'Users waste effort navigating fixed menus to reach task-specific views.',
      'Critical anomalies and root causes get buried beneath routine KPIs.',
      'Fixed workflows slow completion because users cannot reorder priorities.',
    ],
    { x: 7.05, y: 2.28, w: 5.45, h: 2.4, fontSize: 11.5, spaceAfter: 8 }
  );

  // Mapped Hackathon Challenge
  addCard(s, {
    x: 0.6,
    y: 5.15,
    w: 12.13,
    h: 1.6,
    title: 'Direct Mapping to Official Problem Statement (SNH-WD-02)',
    titleColor: C.emeraldSoft,
    borderColor: C.emerald,
    fillColor: '071D1A',
  });
  s.addText(
    'MorphAI directly implements SNH-WD-02 by reading natural-language objectives and dynamically restructuring five dimensions in real time: (1) Information Hierarchy, (2) Component Arrangement, (3) Task-Specific Navigation, (4) Interactive Workflow Sequence, and (5) Content Density.',
    {
      x: 0.84,
      y: 5.66,
      w: 11.65,
      h: 0.9,
      fontFace: FONT,
      fontSize: 12,
      color: C.white,
    }
  );
}

// ============================================================================
// SLIDE 4 — SECTION 03: SOLUTION OVERVIEW
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    4,
    'SECTION 03 • SOLUTION OVERVIEW',
    'Introducing MorphAI – WebMorph',
    '"Stop navigating websites. Let websites navigate around you."'
  );

  const pillars = [
    {
      num: '01',
      title: 'Natural-Language Command Input',
      body: 'Centered command prompt ("What do you want to accomplish today?") with Ctrl+K shortcut, suggested scenarios, and low-confidence clarification guardrails.',
      color: C.blue,
    },
    {
      num: '02',
      title: 'Hybrid Zero-API Intent Engine',
      body: 'Classifies user commands locally across 6+ business categories with confidence scoring, urgency detection, time-period extraction, and entity matching.',
      color: C.violet,
    },
    {
      num: '03',
      title: 'Algorithmic Component Prioritization',
      body: 'Scores all 32 registry widgets using Intent (40%), Task Importance (25%), Urgency (15%), User Preference (10%), and Context (10%) with explainability.',
      color: C.emerald,
    },
    {
      num: '04',
      title: 'Real-Time Interface Reconstruction',
      body: 'Renders a genuine configuration-driven React workspace: reorders widgets, swaps navigation links, generates workflow steps, and adapts to device & accessibility.',
      color: C.amber,
    },
  ];

  pillars.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.6 + col * 6.2;
    const y = 1.78 + row * 2.52;

    addCard(s, {
      x,
      y,
      w: 5.93,
      h: 2.28,
      borderColor: p.color,
    });

    s.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.22,
      y: y + 0.2,
      w: 0.55,
      h: 0.36,
      rectRadius: 0.06,
      fill: { color: p.color },
      line: { color: p.color, width: 0 },
    });
    s.addText(p.num, {
      x: x + 0.22,
      y: y + 0.21,
      w: 0.55,
      h: 0.34,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });

    s.addText(p.title, {
      x: x + 0.9,
      y: y + 0.2,
      w: 4.8,
      h: 0.36,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.white,
      valign: 'middle',
    });

    s.addText(p.body, {
      x: x + 0.22,
      y: y + 0.72,
      w: 5.48,
      h: 1.35,
      fontFace: FONT,
      fontSize: 12,
      color: C.text,
    });
  });
}

// ============================================================================
// SLIDE 5 — SECTION 03: SOLUTION ARCHITECTURE & FEEDBACK LOOP
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    5,
    'SECTION 03 • SOLUTION OVERVIEW',
    'Solution Architecture & Continuous Feedback Loop',
    'How natural-language commands, context signals, and user feedback drive dynamic UI reconstruction.'
  );

  // Left Pipeline Chain (2 columns of connected boxes)
  const leftNodes = [
    { label: '1. USER OBJECTIVE', sub: 'Natural Language Command / Demo Trigger', border: C.blue },
    { label: '2. INTENT DETECTION ENGINE', sub: 'Category Classification, Confidence, Entities & Urgency', border: C.violet },
    { label: '3. COMPONENT PRIORITY ENGINE', sub: 'Weighted Formula (0.40 / 0.25 / 0.15 / 0.10 / 0.10)', border: C.blueSoft },
    { label: '4. DYNAMIC LAYOUT ENGINE', sub: 'Selects Widgets, Column Spans & Content Density', border: C.emerald },
  ];

  leftNodes.forEach((n, i) => {
    const ny = 1.8 + i * 1.25;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: ny,
      w: 5.6,
      h: 0.88,
      rectRadius: 0.08,
      fill: { color: C.surface },
      line: { color: n.border, width: 1.2 },
    });
    s.addText(n.label, {
      x: 0.8,
      y: ny + 0.1,
      w: 5.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.white,
    });
    s.addText(n.sub, {
      x: 0.8,
      y: ny + 0.44,
      w: 5.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.muted,
    });
    if (i < leftNodes.length - 1) {
      s.addShape(pptx.ShapeType.downArrow, {
        x: 3.25,
        y: ny + 0.92,
        w: 0.28,
        h: 0.28,
        fill: { color: C.blueSoft },
        line: { color: C.blueSoft, width: 0 },
      });
    }
  });

  // Right Pipeline Chain
  const rightNodes = [
    { label: '5. NAV & WORKFLOW ENGINE', sub: 'Task-Specific Nav Links + Interactive Step Sequence', border: C.blue },
    { label: '6. ADAPTIVE USER INTERFACE', sub: 'WidgetRenderer Renders React Workspace Configuration', border: C.emerald },
    { label: '7. FEEDBACK & PREFERENCE LEARNING', sub: 'Useful / More Detail / Simplify / Pin / Hide / Boost', border: C.amber },
    { label: '8. UPDATED USER CONTEXT', sub: 'Persisted to localStorage -> Feeds Priority & Layout Engines', border: C.violet },
  ];

  rightNodes.forEach((n, i) => {
    const ny = 1.8 + i * 1.25;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.1,
      y: ny,
      w: 5.63,
      h: 0.88,
      rectRadius: 0.08,
      fill: { color: C.surface },
      line: { color: n.border, width: 1.2 },
    });
    s.addText(n.label, {
      x: 7.3,
      y: ny + 0.1,
      w: 5.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.white,
    });
    s.addText(n.sub, {
      x: 7.3,
      y: ny + 0.44,
      w: 5.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.muted,
    });
    if (i < rightNodes.length - 1) {
      s.addShape(pptx.ShapeType.downArrow, {
        x: 9.76,
        y: ny + 0.92,
        w: 0.28,
        h: 0.28,
        fill: { color: C.violetSoft },
        line: { color: C.violetSoft, width: 0 },
      });
    }
  });

  // Connector from Step 4 to Step 5 and Loop Context Badge
  s.addShape(pptx.ShapeType.rightArrow, {
    x: 6.32,
    y: 3.9,
    w: 0.65,
    h: 0.36,
    fill: { color: C.emeraldSoft },
    line: { color: C.emeraldSoft, width: 0 },
  });

  addCard(s, {
    x: 0.6,
    y: 6.56,
    w: 12.13,
    h: 0.42,
    borderColor: C.blue,
    fillColor: '0F172A',
  });
  s.addText(
    'Context Inputs Feeding Layout & Priority Engines:  Device Viewport (Desktop / Tablet / Mobile)  •  Accessibility Modes (Large Text, High Contrast, Reduced Motion, Simplified)  •  Urgency Level',
    {
      x: 0.78,
      y: 6.61,
      w: 11.75,
      h: 0.32,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.blueSoft,
      align: 'center',
      valign: 'middle',
    }
  );
}

// ============================================================================
// SLIDE 6 — SECTION 03: TECH STACK & WHAT WAS BUILT
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    6,
    'SECTION 03 • SOLUTION OVERVIEW',
    'Verified Technology Stack & Implemented Modules',
    'Full-stack React + Express architecture that works offline/zero-API and syncs when backend is active.'
  );

  // Left: Tech Stack Table
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.4,
    h: 5.0,
    title: 'Key Technologies Used (Verified)',
    titleColor: C.blueSoft,
  });

  const stackRows = [
    ['Frontend', 'React 18.3, TypeScript 5.6, Vite 5.4'],
    ['Styling & UI', 'Tailwind CSS 3.4, Lucide React 0.454'],
    ['Charts & Motion', 'Recharts 2.13, Framer Motion 11.11'],
    ['State', 'Zustand 5.0 (Auth, Workspace & Prefs)'],
    ['Backend API', 'Node.js + Express 4.21 (server/index.mjs)'],
    ['Database', 'File-backed JSON Store + localStorage'],
    ['Auth & RBAC', 'scrypt + HMAC-JWT (Admin / Analyst / Viewer)'],
  ];

  s.addTable(
    stackRows.map(([k, v]) => [
      { text: k, options: { bold: true, color: C.blueSoft, fill: { color: C.surfaceAlt } } },
      { text: v, options: { color: C.text, fill: { color: C.surface } } },
    ]),
    {
      x: 0.82,
      y: 2.28,
      w: 4.96,
      colW: [1.45, 3.51],
      fontFace: FONT,
      fontSize: 10.5,
      border: { type: 'solid', color: C.border, pt: 0.75 },
      margin: [5, 8, 5, 8],
    }
  );

  // Right Top: Implemented Modules
  addCard(s, {
    x: 6.25,
    y: 1.75,
    w: 6.48,
    h: 3.45,
    title: 'Implemented During the Hackathon (Working Live)',
    titleColor: C.emeraldSoft,
    borderColor: C.emerald,
  });

  addBullets(
    s,
    [
      'Natural-language command bar + low-confidence/ambiguity clarification.',
      'Hybrid intent engine + optional Gemini API backend integration (/api/intent/analyze).',
      '32-widget metadata registry + 5-factor weighted priority scoring engine.',
      'Dynamic layout engine, task navigation & interactive 3-to-5 step workflows.',
      'Device adaptation (Desktop/Tablet/Mobile), urgency elevation & 5 A11y modes.',
      'Express REST API + persistent DB (server/db.mjs) + JWT Auth & RBAC.',
      'Feedback learning, Pin/Hide controls, Undo stack & Before/After Compare modal.',
    ],
    { x: 6.48, y: 2.24, w: 6.02, h: 2.8, fontSize: 10.5, spaceAfter: 4 }
  );

  // Right Bottom: Planned Enhancements
  addCard(s, {
    x: 6.25,
    y: 5.38,
    w: 6.48,
    h: 1.37,
    title: 'Planned Future Enhancements',
    titleColor: C.amber,
    borderColor: C.amber,
  });

  addBullets(
    s,
    [
      'Live enterprise ERP/payment gateway webhooks replacing mock domain datasets.',
      'Multi-user real-time collaborative workspaces & cloud PostgreSQL migration.',
    ],
    { x: 6.48, y: 5.84, w: 6.02, h: 0.8, fontSize: 10.5, spaceAfter: 4 }
  );
}

// ============================================================================
// SLIDE 7 — SECTION 04: WEB APPLICATION ARCHITECTURE
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    7,
    'SECTION 04 • TRACK: WEB DEVELOPMENT',
    'Full-Stack Web Application Architecture',
    'Layered separation across React UI, intent/layout engines, Zustand state, Express API, and database persistence.'
  );

  const layers = [
    {
      name: 'Presentation Layer',
      files: 'src/pages/Dashboard.tsx  •  AdaptiveWorkspace.tsx  •  AuthModal.tsx',
      desc: 'Renders 32 reusable React/Recharts widgets from WorkspaceConfiguration plus RBAC sign-in/sign-up modal.',
      color: C.blue,
    },
    {
      name: 'Intent & Layout Engines',
      files: 'src/engines/{intentEngine,priorityEngine,layoutEngine,workflowEngine}.ts',
      desc: 'Classifies commands, scores 32 registry widgets (0–100), resolves device/A11y density, and builds workflows.',
      color: C.violet,
    },
    {
      name: 'State & API Client Layer',
      files: 'src/store/{authStore,workspaceStore,preferenceStore}.ts  •  apiClient.ts',
      desc: 'Manages reactive UI state, undo stack, and authenticated REST sync with automatic offline localStorage fallback.',
      color: C.emerald,
    },
    {
      name: 'Express Backend API Layer',
      files: 'server/index.mjs  •  server/intentService.mjs',
      desc: 'Exposes /api/health, /api/auth/*, /api/intent/analyze, /api/preferences, /api/workspaces, and /api/history.',
      color: C.blueSoft,
    },
    {
      name: 'Auth & RBAC Layer',
      files: 'server/auth.mjs  •  scrypt + HMAC-SHA256 JWT',
      desc: 'Verifies signed bearer tokens and enforces role permissions across Admin, Analyst, and Viewer accounts.',
      color: C.amber,
    },
    {
      name: 'Database & Persistence Layer',
      files: 'server/db.mjs (morphai-db.json)  •  src/utils/persistence.ts',
      desc: 'Persists user accounts, preferences, saved workspaces, audit logs, and history in backend DB + localStorage.',
      color: C.muted,
    },
  ];

  layers.forEach((l, i) => {
    const ly = 1.72 + i * 0.87;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.6,
      y: ly,
      w: 12.13,
      h: 0.76,
      rectRadius: 0.06,
      fill: { color: C.surface },
      line: { color: l.color, width: 1 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: 0.6,
      y: ly,
      w: 0.1,
      h: 0.76,
      fill: { color: l.color },
      line: { color: l.color, width: 0 },
    });
    s.addText(l.name, {
      x: 0.88,
      y: ly + 0.07,
      w: 2.75,
      h: 0.3,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: C.white,
    });
    s.addText(l.files, {
      x: 0.88,
      y: ly + 0.4,
      w: 4.55,
      h: 0.28,
      fontFace: 'Consolas',
      fontSize: 9,
      color: C.blueSoft,
    });
    s.addText(l.desc, {
      x: 5.55,
      y: ly + 0.12,
      w: 7.0,
      h: 0.54,
      fontFace: FONT,
      fontSize: 11,
      color: C.text,
      valign: 'middle',
    });
  });
}

// ============================================================================
// SLIDE 8 — SECTION 04: DATA FLOW & KEY WEB FUNCTIONALITIES
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    8,
    'SECTION 04 • TRACK: WEB DEVELOPMENT',
    'Frontend → Backend → Database/API Workflow & Capabilities',
    'End-to-end request lifecycle across React client, Express REST API, and persistent database.'
  );

  // Horizontal Flow Row
  const steps = [
    ['1. Frontend UI', 'User submits objective or signs in'],
    ['2. Intent & Layout', 'Scores 32 widgets & builds UI config'],
    ['3. Vite Proxy / API', 'Calls Express /api/* with JWT'],
    ['4. Auth & RBAC', 'Verifies token & Admin/Analyst role'],
    ['5. Database Sync', 'Saves prefs, history & layouts to DB'],
    ['6. Live Render', 'UI updates + offline fallback cache'],
  ];

  steps.forEach(([t, d], idx) => {
    const sx = 0.6 + idx * 2.06;
    s.addShape(pptx.ShapeType.roundRect, {
      x: sx,
      y: 1.82,
      w: 1.82,
      h: 1.28,
      rectRadius: 0.08,
      fill: { color: C.surfaceAlt },
      line: { color: idx === 4 ? C.emerald : C.blue, width: 1 },
    });
    s.addText(t, {
      x: sx + 0.1,
      y: 1.94,
      w: 1.62,
      h: 0.32,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.white,
      align: 'center',
    });
    s.addText(d, {
      x: sx + 0.1,
      y: 2.32,
      w: 1.62,
      h: 0.65,
      fontFace: FONT,
      fontSize: 10,
      color: C.text,
      align: 'center',
    });
    if (idx < steps.length - 1) {
      s.addShape(pptx.ShapeType.rightArrow, {
        x: sx + 1.85,
        y: 2.34,
        w: 0.18,
        h: 0.22,
        fill: { color: C.blueSoft },
        line: { color: C.blueSoft, width: 0 },
      });
    }
  });

  // 3 Capability Cards
  const caps = [
    {
      title: 'Dynamic Rendering & Prioritization',
      color: C.blueSoft,
      items: [
        'Configuration-driven WidgetRenderer swaps widgets, column spans, and order.',
        'Per-widget "Why am I seeing this?" reveals exact formula weights.',
        'Interactive tables, Recharts visuals, CSV/JSON export, and 1-click fixes.',
      ],
    },
    {
      title: 'Screen-Space & Device Adaptation',
      color: C.violetSoft,
      items: [
        'Detects viewport width via useViewport hook + Resize events.',
        'Desktop (3-col, up to 8 widgets), Tablet (2-col, 5), Mobile (1-col, 4).',
        'Demo Preview Switcher lets judges test Desktop/Tablet/Mobile live.',
      ],
    },
    {
      title: 'Accessibility, Feedback & Restore',
      color: C.emeraldSoft,
      items: [
        '5 accessibility modes: Large Text, High Contrast, Reduced Motion, Simplified Layout, Keyboard Hints.',
        'Feedback bar + Pin/Hide/Boost controls adapt future layouts.',
        'Undo stack, Restore Default, Saved Layouts, and History tabs.',
      ],
    },
  ];

  caps.forEach((c, idx) => {
    const cx = 0.6 + idx * 4.11;
    addCard(s, {
      x: cx,
      y: 3.45,
      w: 3.9,
      h: 3.3,
      title: c.title,
      titleColor: c.color,
    });
    addBullets(s, c.items, {
      x: cx + 0.22,
      y: 4.02,
      w: 3.46,
      h: 2.55,
      fontSize: 11,
      spaceAfter: 8,
    });
  });
}

// ============================================================================
// SLIDE 9 — SECTION 04: WEB DEVELOPMENT TRACK CHECKLIST
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    9,
    'SECTION 04 • WEB DEVELOPMENT TRACK CHECKLIST',
    'Web Development Track Checklist',
    'Transparent verification of actual implementation status across all 9 required track items.'
  );

  const checklist = [
    ['1. Frontend Technologies', 'Implemented', 'React 18.3, TypeScript 5.6 (strict), Vite 5.4, Tailwind CSS 3.4'],
    ['2. Backend Technologies', 'Implemented', 'Node.js + Express 4.21 REST server (server/index.mjs) with CORS & static serving'],
    ['3. Database', 'Implemented', 'Persistent JSON database (server/db.mjs -> morphai-db.json) + browser localStorage cache'],
    ['4. APIs / Integrations', 'Implemented', 'REST endpoints (/api/auth/*, /api/intent/analyze, /api/preferences, /api/workspaces) + optional Gemini API'],
    ['5. Auth & Authorization', 'Implemented', 'scrypt password hashing, HMAC-SHA256 JWT tokens & RBAC (Admin, Analyst, Viewer)'],
    ['6. Hosting / Deployment', 'Configured', 'Production Express server serves dist/, plus render.yaml, Dockerfile & .env.example'],
    ['7. Architecture', 'Implemented', 'Modular 6-layer full-stack architecture separating UI, engines, state, API & DB'],
    ['8. Performance', 'Implemented', 'Vite manualChunks (charts, motion), viewport widget caps, Reduced Motion mode'],
    ['9. Key Libraries', 'Implemented', 'Express 4.21, Zustand 5.0, Recharts 2.13, Framer Motion 11.11, Lucide React 0.454'],
  ];

  s.addTable(
    [
      [
        { text: 'Checklist Item', options: { bold: true, color: C.white, fill: { color: '172554' } } },
        { text: 'Actual Status', options: { bold: true, color: C.white, fill: { color: '172554' } } },
        { text: 'Implementation Details', options: { bold: true, color: C.white, fill: { color: '172554' } } },
      ],
      ...checklist.map(([item, status, detail]) => [
        { text: item, options: { bold: true, color: C.white, fill: { color: C.surfaceAlt } } },
        {
          text: status,
          options: {
            bold: true,
            color: status.includes('Not') ? C.amber : C.emeraldSoft,
            fill: { color: C.surface },
          },
        },
        { text: detail, options: { color: C.text, fill: { color: C.surface } } },
      ]),
    ],
    {
      x: 0.6,
      y: 1.72,
      w: 12.13,
      colW: [2.75, 2.05, 7.33],
      fontFace: FONT,
      fontSize: 10.5,
      border: { type: 'solid', color: C.border, pt: 0.75 },
      margin: [5, 8, 5, 8],
    }
  );
}

// ============================================================================
// SLIDE 10 — SECTION 05: EXPECTED IMPACT & KEY DIFFERENTIATORS
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    10,
    'SECTION 05 • IMPACT & DEMO SUMMARY',
    'Expected Impact & Core Innovation',
    'Moving beyond responsive resizing to intent-driven interface synthesis.'
  );

  // Left: Expected Impact
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.5,
    h: 5.0,
    title: 'Expected Impact & Value',
    titleColor: C.emeraldSoft,
    borderColor: C.emerald,
  });
  addBullets(
    s,
    [
      'Reduced Navigation Friction: replaces multi-page hunting with task-specific links.',
      'Faster Access to Relevant Data: surfaces top-scored widgets in slot #1 immediately.',
      'Lower Cognitive Load: hides or defers low-relevance components automatically.',
      'Focused Execution: turns static charts into sequential, interactive workflows.',
      'Better Screen Utilization: re-architects layout density across Desktop, Tablet & Mobile.',
      'Inclusive Usability: accessibility preferences restructure layout complexity, not just colors.',
    ],
    { x: 0.84, y: 2.32, w: 5.02, h: 4.2, fontSize: 11.5, spaceAfter: 9 }
  );

  // Right: 8 Key Differentiators
  addCard(s, {
    x: 6.35,
    y: 1.75,
    w: 6.38,
    h: 5.0,
    title: '8 Key Differentiators Over Static Dashboards',
    titleColor: C.violetSoft,
    borderColor: C.violet,
  });

  const diffs = [
    ['1. Intent Reconstruction', 'Rebuilds entire widget set & order around user objective'],
    ['2. Algorithmic Priority', 'Transparent 5-factor formula with live score badges'],
    ['3. Context Navigation', 'Nav links & live badges morph per detected task'],
    ['4. Guided Workflows', 'Actionable step-by-step sequence with persisted state'],
    ['5. Screen-Space Aware', 'Changes visible widget count & hierarchy per device'],
    ['6. Accessibility Aware', 'Simplified & Large Text modes reduce column crowding'],
    ['7. Feedback Learning', 'Pin, Hide, Simplify & Show More adapt future layouts'],
    ['8. Explainable & Undoable', '"Why this layout?", "Compare Interface" diff & Undo'],
  ];

  diffs.forEach(([title, desc], i) => {
    const dy = 2.28 + i * 0.54;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.58,
      y: dy,
      w: 5.92,
      h: 0.45,
      rectRadius: 0.05,
      fill: { color: C.surfaceAlt },
      line: { color: C.border, width: 0.5 },
    });
    s.addText(title, {
      x: 6.72,
      y: dy + 0.04,
      w: 2.15,
      h: 0.36,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.blueSoft,
      valign: 'middle',
    });
    s.addText(desc, {
      x: 8.85,
      y: dy + 0.04,
      w: 3.55,
      h: 0.36,
      fontFace: FONT,
      fontSize: 10,
      color: C.text,
      valign: 'middle',
    });
  });
}

// ============================================================================
// SLIDE 11 — SECTION 05: DEMO 1 & 2 (BEFORE vs AFTER TRANSACTION INVESTIGATION)
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    11,
    'SECTION 05 • IMPACT & DEMO SUMMARY',
    'Demo 1 & 2: Default Dashboard → Transaction Investigation',
    'Conceptual UI comparison reflecting actual MorphAI Layout Engine output (Before vs After).'
  );

  // BEFORE CARD
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.55,
    h: 5.0,
    title: 'DEMO 1: BEFORE — Default Workspace (7 Widgets)',
    titleColor: C.muted,
    borderColor: C.border,
  });
  s.addText('Navigation:  Overview  |  Analytics  |  Transactions  |  Customers  |  Reports', {
    x: 0.84,
    y: 2.22,
    w: 5.08,
    h: 0.32,
    fontFace: 'Consolas',
    fontSize: 9.5,
    color: C.muted,
  });
  addBullets(
    s,
    [
      'Executive Business Pulse (Revenue, Customers, Failures, SLA)',
      'Revenue & Quota Snapshot (Monthly run-rate chart)',
      'Sales Trend vs Target',
      'Customer Performance Overview',
      'Operational SLA & Incident Load',
      'Gateway & Platform Health',
      'Live Operational Activity Feed',
    ],
    { x: 0.84, y: 2.66, w: 5.05, h: 3.2, fontSize: 11, spaceAfter: 8 }
  );
  s.addText('General 3-column executive view before any user objective is entered.', {
    x: 0.84,
    y: 6.18,
    w: 5.05,
    h: 0.4,
    fontFace: FONT,
    fontSize: 10.5,
    italic: true,
    color: C.muted,
  });

  // Center Arrow
  s.addShape(pptx.ShapeType.rightArrow, {
    x: 6.26,
    y: 3.95,
    w: 0.78,
    h: 0.48,
    fill: { color: C.blue },
    line: { color: C.blue, width: 0 },
  });

  // AFTER CARD
  addCard(s, {
    x: 7.15,
    y: 1.75,
    w: 5.58,
    h: 5.0,
    title: 'DEMO 2: AFTER — "Investigate today\'s failed transactions."',
    titleColor: C.blueSoft,
    borderColor: C.blue,
    fillColor: '0B1528',
  });
  s.addText('Nav: Investigation Overview | Failed Transactions | Root Causes | Events | Resolution', {
    x: 7.38,
    y: 2.22,
    w: 5.15,
    h: 0.34,
    fontFace: 'Consolas',
    fontSize: 9,
    color: C.blueSoft,
  });
  addBullets(
    s,
    [
      '#1 Failed Transaction Overview (221 failed, $40,040 at risk — live updates)',
      '#2 Failed Transactions Inspector (searchable, filterable table + Retry button)',
      '#3 Root Cause Analysis (Stripe US-East saturation 94% confidence)',
      '#4 Resolution Recommendations (1-click US-West failover & batch replay)',
      '#5 Success vs Failure Rate + Error Category Distribution charts',
      '#6 Related System & Deploy Events timeline',
    ],
    { x: 7.38, y: 2.66, w: 5.15, h: 2.85, fontSize: 10.8, spaceAfter: 6 }
  );

  s.addShape(pptx.ShapeType.roundRect, {
    x: 7.38,
    y: 5.75,
    w: 5.12,
    h: 0.82,
    rectRadius: 0.06,
    fill: { color: '172554' },
    line: { color: C.blueSoft, width: 0.75 },
  });
  s.addText(
    'Generated 5-Step Workflow:\nIdentify Failures → Analyse Patterns → Investigate Root Causes → Examine Events → Apply Resolution',
    {
      x: 7.52,
      y: 5.82,
      w: 4.84,
      h: 0.68,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.white,
    }
  );
}

// ============================================================================
// SLIDE 12 — SECTION 05: DEMO 3 & 4 (SALES REPORTING & CUSTOMER ANALYSIS)
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    12,
    'SECTION 05 • IMPACT & DEMO SUMMARY',
    'Demo 3 & 4: Sales Reporting & Customer Performance',
    'Each natural-language command produces a dedicated workspace, navigation bar, and workflow.'
  );

  // DEMO 3: Sales Reporting
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.9,
    h: 5.0,
    title: 'DEMO 3: "Prepare this month\'s sales report."',
    titleColor: C.emeraldSoft,
    borderColor: C.emerald,
  });
  s.addText('Nav: Report Overview | Revenue | Products | Regions | Growth | Export', {
    x: 0.84,
    y: 2.24,
    w: 5.42,
    h: 0.3,
    fontFace: 'Consolas',
    fontSize: 9.5,
    color: C.emeraldSoft,
  });
  addBullets(
    s,
    [
      'Revenue Overview & Growth KPIs ($571,000 MTD, +24.8% YoY).',
      'Report Preview & Export Studio (date-range selector + live CSV & JSON download).',
      'Sales Trend vs Target & Prior Year (toggle Month / Quarter).',
      'Top-Selling Products table (units, revenue, growth %, margin %).',
      'Regional Sales Performance & Growth Variance Analysis.',
    ],
    { x: 0.84, y: 2.72, w: 5.42, h: 2.75, fontSize: 11.2, spaceAfter: 8 }
  );
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.84,
    y: 5.72,
    w: 5.42,
    h: 0.82,
    rectRadius: 0.06,
    fill: { color: C.surfaceAlt },
    line: { color: C.emerald, width: 0.75 },
  });
  s.addText(
    '5-Step Workflow: Select Period → Analyse Revenue → Compare Products & Regions → Review Growth Drivers → Generate & Export Report',
    {
      x: 1.0,
      y: 5.82,
      w: 5.1,
      h: 0.62,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.white,
    }
  );

  // DEMO 4: Customer Analysis
  addCard(s, {
    x: 6.8,
    y: 1.75,
    w: 5.93,
    h: 5.0,
    title: 'DEMO 4: "Analyse customer performance."',
    titleColor: C.violetSoft,
    borderColor: C.violet,
  });
  s.addText('Nav: Customer Overview | Segmentation | Retention | Customer Value | Activity', {
    x: 7.04,
    y: 2.24,
    w: 5.45,
    h: 0.3,
    fontFace: 'Consolas',
    fontSize: 9.5,
    color: C.violetSoft,
  });
  addBullets(
    s,
    [
      'Customer Performance Overview (5,248 customers, 89.4% retention, avg CLV).',
      'Customer Activity Directory (search, status filter, click-to-inspect record).',
      'Retention Cohort Curves (Enterprise, Mid-Market, Growth SMB 6-month trends).',
      'Customer Segmentation Breakdown & New vs Returning Customers chart.',
      'Inactive & At-Risk Accounts panel with one-click Win-Back outreach queue.',
    ],
    { x: 7.04, y: 2.72, w: 5.45, h: 2.75, fontSize: 11.2, spaceAfter: 8 }
  );
  s.addShape(pptx.ShapeType.roundRect, {
    x: 7.04,
    y: 5.72,
    w: 5.45,
    h: 0.82,
    rectRadius: 0.06,
    fill: { color: C.surfaceAlt },
    line: { color: C.violet, width: 0.75 },
  });
  s.addText(
    '4-Step Workflow: Select Segment → Analyse Retention Cohorts → Identify Inactive Users → Review Customer Value',
    {
      x: 7.2,
      y: 5.82,
      w: 5.12,
      h: 0.62,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.white,
    }
  );
}

// ============================================================================
// SLIDE 13 — SECTION 05: DEMO 5 (USER FEEDBACK & WHAT JURY SHOULD OBSERVE)
// ============================================================================
{
  const s = pptx.addSlide();
  styleBaseSlide(
    s,
    13,
    'SECTION 05 • IMPACT & DEMO SUMMARY',
    'Demo 5: Urgent Triage, User Feedback & Jury Checklist',
    'Demonstrating continuous adaptation, explainability, and live interface comparison.'
  );

  // Top Left: Urgent Monitoring Demo
  addCard(s, {
    x: 0.6,
    y: 1.75,
    w: 5.9,
    h: 2.45,
    title: 'Urgent Issues Demo ("most urgent business issues")',
    titleColor: C.red,
    borderColor: C.red,
  });
  addBullets(
    s,
    [
      'Critical Alerts Banner pinned at slot #1 with Acknowledge toggle.',
      'Tasks sorted Critical → Medium → Low with live Mark Resolved.',
      '"Focus Critical Only" header action filters out non-critical noise.',
    ],
    { x: 0.84, y: 2.26, w: 5.42, h: 1.75, fontSize: 11, spaceAfter: 6 }
  );

  // Top Right: Demo 5 User Feedback
  addCard(s, {
    x: 6.8,
    y: 1.75,
    w: 5.93,
    h: 2.45,
    title: 'DEMO 5: User Feedback & Preference Learning',
    titleColor: C.amber,
    borderColor: C.amber,
  });
  addBullets(
    s,
    [
      'Feedback bar: Useful, Show More, Simplify, Rearrange, Hide Irrelevant.',
      'Per-widget Pin/Unpin, Priority Boost (+1/-1), and Hide controls.',
      'Updates localStorage and visibly adjusts subsequent workspace layouts.',
    ],
    { x: 7.04, y: 2.26, w: 5.45, h: 1.75, fontSize: 11, spaceAfter: 6 }
  );

  // Bottom: What the Jury Should Observe
  addCard(s, {
    x: 0.6,
    y: 4.42,
    w: 12.13,
    h: 2.35,
    title: 'What the Jury Should Observe During the Live Demonstration',
    titleColor: C.blueSoft,
    borderColor: C.blue,
  });

  const juryChecks = [
    ['1. Intent Recognition & Guardrails', 'Valid commands classify cleanly; unrelated commands (e.g. "order pizza") trigger clarification.'],
    ['2. Real Component Rearrangement', 'Widgets are added, removed, and re-scored — never static screenshot swaps.'],
    ['3. Information Hierarchy & Urgency', 'Critical panels automatically move to top full-width slots with clear priority scores.'],
    ['4. Navigation & Workflow Transformation', 'Navigation links and sequential workflow steps update immediately without reload.'],
    ['5. Device & Accessibility Adaptation', 'Switching Desktop/Tablet/Mobile or Simplified/Large Text recalculates layout density.'],
    ['6. Transparency, Compare & Undo', '"Why this layout?", "Compare Interface" diff modal, and Undo/Restore work live.'],
  ];

  juryChecks.forEach(([head, sub], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const jx = 0.84 + col * 5.95;
    const jy = 4.94 + row * 0.58;
    s.addText(head, {
      x: jx,
      y: jy,
      w: 5.75,
      h: 0.24,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.white,
    });
    s.addText(sub, {
      x: jx,
      y: jy + 0.23,
      w: 5.75,
      h: 0.28,
      fontFace: FONT,
      fontSize: 9.5,
      color: C.muted,
    });
  });
}

// ============================================================================
// SLIDE 14 — CLOSING SLIDE
// ============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.bg };

  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: C.violet },
    line: { color: C.violet, width: 0 },
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 4.4,
    y: 1.55,
    w: 4.53,
    h: 0.4,
    rectRadius: 0.08,
    fill: { color: '111C35' },
    line: { color: C.blue, width: 1 },
  });
  s.addText('THANK YOU  •  LIVE DEMO READY', {
    x: 4.4,
    y: 1.58,
    w: 4.53,
    h: 0.34,
    fontFace: FONT,
    fontSize: 11,
    bold: true,
    color: C.blueSoft,
    align: 'center',
    valign: 'middle',
  });

  s.addText('MorphAI – Websites That Adapt to What You Want to Achieve.', {
    x: 1.1,
    y: 2.35,
    w: 11.13,
    h: 1.35,
    fontFace: FONT,
    fontSize: 34,
    bold: true,
    color: C.white,
    align: 'center',
    valign: 'middle',
  });

  s.addText('Your Intent. Your Interface. Your Workflow.', {
    x: 2.0,
    y: 3.82,
    w: 9.33,
    h: 0.5,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.violetSoft,
    align: 'center',
  });

  addCard(s, {
    x: 2.1,
    y: 4.85,
    w: 9.13,
    h: 1.45,
    borderColor: C.borderAccent,
    fillColor: C.surface,
  });

  s.addText(
    'Participant: [INSERT YOUR FULL NAME]   |   Track: Web Development   |   Project ID: SNH-WD-02\nEvent: Spectov Hackathon   |   GitHub: https://github.com/ankitkumar-025/morphai-webmorph',
    {
      x: 2.3,
      y: 5.1,
      w: 8.73,
      h: 0.95,
      fontFace: FONT,
      fontSize: 12,
      color: C.text,
      align: 'center',
      valign: 'middle',
    }
  );
}

const primaryPath = path.resolve(process.cwd(), 'MorphAI-WebMorph-Spectov-Presentation.pptx');
try {
  await pptx.writeFile({ fileName: primaryPath });
  console.log(`Generated presentation: ${primaryPath}`);
} catch (err) {
  if (err && err.code === 'EBUSY') {
    const fallbackPath = path.resolve(
      process.cwd(),
      'MorphAI-WebMorph-Spectov-Presentation-updated.pptx'
    );
    await pptx.writeFile({ fileName: fallbackPath });
    console.log(
      `Primary file is currently open/locked in PowerPoint. Generated updated presentation at: ${fallbackPath}`
    );
  } else {
    throw err;
  }
}
