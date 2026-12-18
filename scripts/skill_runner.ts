import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "312",
  "slug": "seo-landing-page-copy-pas-aida",
  "title": "Conversion Landing Page Copywriting Using Value-First Frameworks",
  "description": "Writes conversion-focused landing page copy using PAS, AIDA, and Value-Proposition hierarchies with clear above-the-fold positioning, objection handling, and frictionless CTAs.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Product & Offer Details",
      "detail": "Core product capability, pricing/trial structure, setup time, and primary conversion goal (demo, signup, purchase)."
    },
    {
      "field": "Target Persona & Awareness Level",
      "detail": "Buyer role, top 3 pains, current workaround/status quo, and whether traffic is cold, problem-aware, or solution-aware."
    },
    {
      "field": "Proof & Differentiators",
      "detail": "Customer metrics, case study quotes, security badges, integrations, and what competitors fail to do."
    },
    {
      "field": "Traffic Source Context",
      "detail": "Whether visitors arrive from organic search, Google Ads, LinkedIn Ads, or outbound email."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Craft the Above-the-Fold Hero Block",
      "actions": [
        "Write an H1 headline (<= 10 words) pairing the core outcome with the product category, plus a 1-2 sentence subheadline explaining how it works and for whom.",
        "Define one primary CTA button with action-value copy (for example, 'Start Free 14-Day Trial') and a risk-reducer micro-line ('No credit card required')."
      ]
    },
    {
      "stepTitle": "Agitate the Status-Quo Problem (PAS)",
      "actions": [
        "Articulate the concrete cost of the current manual workaround or legacy tool in the buyer's own words.",
        "Transition cleanly into the product's core mechanism as the direct relief."
      ]
    },
    {
      "stepTitle": "Structure Feature-to-Outcome Blocks",
      "actions": [
        "Convert 3-4 key capabilities into Outcome Headline + Short Explanation + Visual/UI cue pairs.",
        "Avoid feature-dumping; tie every capability to time saved, risk reduced, or revenue gained."
      ]
    },
    {
      "stepTitle": "Embed Proof and Neutralize Objections",
      "actions": [
        "Pair major claims with customer metrics, named testimonials, or a concise before/after comparison.",
        "Add a focused FAQ or objection-handling strip addressing setup time, migration, security, and pricing."
      ]
    },
    {
      "stepTitle": "Close with a High-Clarity Final CTA",
      "actions": [
        "Restate the core transformation in a closing CTA banner with zero competing exit links.",
        "Run a 5-second clarity check and mobile fold audit on the full copy deck."
      ]
    }
  ],
  "rules": [
    "Hero Formula: [Specific Outcome] + [For Whom / Category] + [How / Without Pain].",
    "PAS Flow: Problem (status-quo friction) -> Agitate (quantified cost of inaction) -> Solve (your mechanism + proof).",
    "CTA Microcopy Rule: Pair every primary CTA with a 3-6 word friction reducer (setup time, free tier, or cancel anytime)."
  ],
  "pitfalls": [
    "Opening with abstract slogans like 'Empowering the Future of Work' that force visitors to guess what the software actually does.",
    "Using generic, unattributed testimonials ('Great product! - John D.') instead of specific outcome quotes.",
    "Giving visitors 4 competing CTAs in the hero section."
  ],
  "checklist": [
    "Section-by-section landing page copy deck (Hero, Problem, Mechanism, Features, Proof, FAQ, Final CTA).",
    "2-3 alternative H1/subheadline variants for A/B testing.",
    "Visual direction notes specifying what screenshot, diagram, or metric accompanies each block.",
    "5-second clarity and objection-coverage verification checklist."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
