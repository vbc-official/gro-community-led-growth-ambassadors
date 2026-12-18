#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
