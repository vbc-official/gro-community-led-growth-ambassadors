# Turning Power Users into Community Ambassadors and Advocates (Biến người dùng tích cực thành đại sứ cộng đồng và người ủng hộ)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-community-led-growth-ambassadors` | **License:** MIT

- **EN:** Transforms active power users into an organized community ambassador program that drives organic referrals, user-generated content, and peer onboarding.
- **VI:** **Biến người dùng tích cực thành đại sứ cộng đồng và người ủng hộ** - Chuyển hóa nhóm người dùng thành thạo thành mạng lưới đại sứ cộng đồng có tổ chức nhằm thúc đẩy giới thiệu tự nhiên, nội dung do người dùng tạo và hỗ trợ thành viên mới.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Turning Power Users into Community Ambassadors and Advocates** (**Biến người dùng tích cực thành đại sứ cộng đồng và người ủng hộ**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- A product has passionate power users who already answer questions or share tips organically.
- Customer acquisition costs are rising and peer-to-peer trust is a major purchase driver.
- Launching an ambassador, champion, or creator-advocate cohort without building a bloated unpaid-labor scheme.

**Sample Prompts (EN / VI):**
- *"Use `gro-community-led-growth-ambassadors` to execute Turning Power Users into Community Ambassadors and Advocates for my current project."*
- *"Áp dụng skill `gro-community-led-growth-ambassadors` (Biến người dùng tích cực thành đại sứ cộng đồng và người ủng hộ) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Turning Power Users into Community Ambassadors and Advocates."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Ambassadors stay motivated by status, early access, community connection, and genuine impact - not just cheap swag.
- Recruit proven power users first; never recruit random strangers who do not use the product.
- Give ambassadors clear, lightweight missions and trackable attribution.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Power User & NPS Data** | Users with top 10% product usage, 9-10 NPS scores, or active community forum/social participation. |
| **Program Budget & Perks** | Available perks (free pro/team licenses, beta access, event invites, rev-share, exclusive merch). |
| **Target Outcomes** | Primary goals (peer support deflection, UGC/case studies, campus/city events, or referral signups). |
| **Community Platform & Attribution** | Hosting platform (Slack, Discord, Circle) and referral/UTM tracking mechanism. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Power User & NPS Data": "<Users with top 10% product usage, 9-10 NPS score>",
  "Program Budget & Perks": "<Available perks (free pro/team licenses, beta ac>",
  "Target Outcomes": "<Primary goals (peer support deflection, UGC/case>",
  "Community Platform & Attribution": "<Hosting platform (Slack, Discord, Circle) and re>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Identify and Segment Power Users
  - Query product analytics for users in the top decile of weekly active usage, feature breadth, or successful invites.
  - Cross-reference with NPS promoters (9-10) and positive support/social mentions.

### Step 2: Design Tiered Value Exchange
  - Define clear ambassador tiers (e.g., Advocate -> Certified Champion) with escalating perks: product credits, roadmap briefings, co-marketing spotlights, and career/profile badges.
  - Keep expectations transparent and realistic (e.g., 1-2 hours/month, zero forced spam).

### Step 3: Launch Cohort Onboarding and Playbooks
  - Invite an initial pilot cohort of 15-30 vetted power users via personalized outreach from founders or community leads.
  - Provide ready-to-use templates, speaking decks, unique referral links, and a private Slack/Discord channel.

### Step 4: Run Monthly Missions and Recognition
  - Publish 1-2 clear monthly missions (e.g., share a workflow template, host a local meetup, review on G2/Trustpilot).
  - Spotlight top contributors publicly in newsletters and product release notes.

### Step 5: Measure Program ROI and Retention
  - Track ambassador-driven referrals, UGC assets produced, support questions answered, and ambassador churn.
  - Refresh cohorts quarterly, graduating inactive members gracefully without drama.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Pilot Cohort Size: Start with 15-30 high-intent power users before scaling to 100+.
- Active Ratio Target: >= 50-60% of ambassadors completing at least 1 mission per quarter.
- Value-First Rule: Never ask ambassadors to post generic ad copy; amplify their authentic workflows and stories.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Recruiting hundreds of inactive users who just want free merch and never advocate.
- [!] Treating ambassadors like unpaid sales reps with aggressive quotas.
- [!] Letting the private ambassador channel go silent with zero internal team engagement.

### Verification Checklist
- [ ] Power-user identification query and initial 30-person invite list.
- [ ] Ambassador tier & perks structure with clear Terms of Participation.
- [ ] Onboarding welcome kit and monthly mission calendar.
- [ ] Program KPI tracker (referrals, UGC, community deflection, active rate).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-community-led-growth-ambassadors.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-community-led-growth-ambassadors` (Windows) or `~/.gemini/config/plugins/gro-community-led-growth-ambassadors` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-community-led-growth-ambassadors/` into `.agents/skills/gro-community-led-growth-ambassadors` or `.claude/skills/gro-community-led-growth-ambassadors`.

### Repository Layout / Cấu trúc tệp
```text
gro-community-led-growth-ambassadors/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-community-led-growth-ambassadors/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
