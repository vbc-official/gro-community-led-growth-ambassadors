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
