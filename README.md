# MorphAI – WebMorph (Spectov Hackathon | SNH-WD-02)

> **"Stop navigating websites. Let websites navigate around you."**

MorphAI – WebMorph is an intent-driven adaptive web platform built with React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion, and Zustand. Instead of forcing users through static dashboards and fixed menus, MorphAI infers the user's natural-language objective and dynamically reconstructs its component hierarchy, layout density, task-specific navigation, interactive workflow, and controls.

## Running Locally

```bash
npm install
npm run dev
```

To type-check and build for production:

```bash
npm run build
```

## Architecture Highlights

- **Intent Detection Engine** (`src/engines/intentEngine.ts`): Hybrid zero-API classifier with weighted phrase/keyword scoring, entity & time-period extraction, urgency detection, and ambiguity/unknown clarification prompts.
- **Component Registry & Priority Engine** (`src/data/widgetRegistry.ts`, `src/engines/priorityEngine.ts`): 32 metadata-driven widgets scored with the transparent formula `Intent (40%) + Task Importance (25%) + Urgency (15%) + User Preference (10%) + Context (10%)`.
- **Dynamic Layout & Workflow Engines** (`src/engines/layoutEngine.ts`, `src/engines/workflowEngine.ts`): Reconfigures visible components, column spans, navigation items, and sequential interactive workflow steps per intent, device (`Desktop` / `Tablet` / `Mobile`), urgency, and accessibility settings.
- **Continuous Adaptation, Undo & Before/After Comparison**: Supports pinning, hiding, priority adjustments, LocalStorage persistence, undo stack, and live `"Compare Interface"` diffing.
