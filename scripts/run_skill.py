#!/usr/bin/env python3
"""Python runner and input validator for seo-landing-page-copy-pas-aida."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
