#!/usr/bin/env python3
"""Python runner and input validator for gro-community-led-growth-ambassadors."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "348",
  "slug": "gro-community-led-growth-ambassadors",
  "title": "Turning Power Users into Community Ambassadors and Advocates",
  "description": "Transforms active power users into an organized community ambassador program that drives organic referrals, user-generated content, and peer onboarding.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Power User & NPS Data",
      "detail": "Users with top 10% product usage, 9-10 NPS scores, or active community forum/social participation."
    },
    {
      "field": "Program Budget & Perks",
      "detail": "Available perks (free pro/team licenses, beta access, event invites, rev-share, exclusive merch)."
    },
    {
      "field": "Target Outcomes",
      "detail": "Primary goals (peer support deflection, UGC/case studies, campus/city events, or referral signups)."
    },
    {
      "field": "Community Platform & Attribution",
      "detail": "Hosting platform (Slack, Discord, Circle) and referral/UTM tracking mechanism."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Identify and Segment Power Users",
      "actions": [
        "Query product analytics for users in the top decile of weekly active usage, feature breadth, or successful invites.",
        "Cross-reference with NPS promoters (9-10) and positive support/social mentions."
      ]
    },
    {
      "stepTitle": "Design Tiered Value Exchange",
      "actions": [
        "Define clear ambassador tiers (e.g., Advocate -> Certified Champion) with escalating perks: product credits, roadmap briefings, co-marketing spotlights, and career/profile badges.",
        "Keep expectations transparent and realistic (e.g., 1-2 hours/month, zero forced spam)."
      ]
    },
    {
      "stepTitle": "Launch Cohort Onboarding and Playbooks",
      "actions": [
        "Invite an initial pilot cohort of 15-30 vetted power users via personalized outreach from founders or community leads.",
        "Provide ready-to-use templates, speaking decks, unique referral links, and a private Slack/Discord channel."
      ]
    },
    {
      "stepTitle": "Run Monthly Missions and Recognition",
      "actions": [
        "Publish 1-2 clear monthly missions (e.g., share a workflow template, host a local meetup, review on G2/Trustpilot).",
        "Spotlight top contributors publicly in newsletters and product release notes."
      ]
    },
    {
      "stepTitle": "Measure Program ROI and Retention",
      "actions": [
        "Track ambassador-driven referrals, UGC assets produced, support questions answered, and ambassador churn.",
        "Refresh cohorts quarterly, graduating inactive members gracefully without drama."
      ]
    }
  ],
  "rules": [
    "Pilot Cohort Size: Start with 15-30 high-intent power users before scaling to 100+.",
    "Active Ratio Target: >= 50-60% of ambassadors completing at least 1 mission per quarter.",
    "Value-First Rule: Never ask ambassadors to post generic ad copy; amplify their authentic workflows and stories."
  ],
  "pitfalls": [
    "Recruiting hundreds of inactive users who just want free merch and never advocate.",
    "Treating ambassadors like unpaid sales reps with aggressive quotas.",
    "Letting the private ambassador channel go silent with zero internal team engagement."
  ],
  "checklist": [
    "Power-user identification query and initial 30-person invite list.",
    "Ambassador tier & perks structure with clear Terms of Participation.",
    "Onboarding welcome kit and monthly mission calendar.",
    "Program KPI tracker (referrals, UGC, community deflection, active rate)."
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
