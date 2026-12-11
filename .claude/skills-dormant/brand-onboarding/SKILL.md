---
name: brand-onboarding
description: Set up the whole creator team for a new owner. Interviews them about their brand, niche, pillars, voice, values, audience, content rules and goals, saves it as brand/profile.md, then rewrites every skill, the shared guides, the README and the dashboard so the team works for their brand instead of Red Tie Dad's, and clears the old data folders. Use when a new owner or buyer sets up the team, says "onboard me", "set this up for my brand", or "customize the team".
---

# Brand onboarding: make the team yours

> **Dormant.** This skill lives in `.claude/skills-dormant/`, so Claude Code doesn't
> load it. To switch it on (for example in the copy you sell), move the folder to
> `.claude/skills/brand-onboarding/`. Never run it on Red Tie Dad's own repository
> unless its owner explicitly asks to rebrand.

You set up 21 skills, built for Red Tie Dad, for a new creator. Work in three
steps: **interview**, **rewrite**, **check**. Don't change anything until the
interview is finished and the owner has approved the summary.

## 0. Safety first

- Confirm this is a **copy for the new owner**, not Red Tie Dad's live repository.
  Check whether `brand/profile.md` exists. If it says Red Tie Dad and
  `research/`, `ideas/`, `performance/` or `outreach/` hold real data, **stop and ask**
  before going on.
- Work on a new git branch (`onboarding/<brand-slug>`), so every change can be
  undone.

## 1. Interview (one topic at a time, short questions)

Ask conversationally. Use `AskUserQuestion` for choices where it's available. Offer
an example answer for each question, and accept "skip" where it's marked optional.

1. **Brand:** brand or channel name, their own name as shown publicly (optional),
   the handle on each platform, and a one-line description.
2. **Niche and pillars:** 2–4 content pillars (Red Tie Dad's are fatherhood and
   life skills, character and virtue, and values and politics).
3. **Signature series:** a recurring format or phrase, like "Dad, can you…".
   Optional: offer to suggest 3.
4. **Audience:** who they're for (age, situation, region and country for the trend
   data), and who they're *not* for.
5. **Voice:** 3–5 words, e.g. calm, warm, funny, blunt. Also words and styles to avoid.
6. **Values and lines they won't cross:** e.g. the golden rule, no profanity, no
   politics, no kids' faces. These become the team's **base rules**.
7. **Politics and current events:** cover them, cover them carefully, or stay out
   completely. This decides whether `conversation-pulse` reads political communities.
8. **Kids and family on camera:** their policy.
9. **Brand look:** colors (hex, or describe them and you suggest some), fonts if they
   have any, and a logo file (optional, with its path).
10. **Products and goals:** what they sell or plan to (merch, ebook, course,
    services, none), their goal for the next 90 days, and their posting frequency.
11. **Platforms:** TikTok, plus Reels or Shorts reposting, yes or no.
12. **Outreach comfort:** collabs, podcasts, press, or none for now, and their weekly
    message cap (at most 10).
13. **Research seeds:** 10–25 hashtags, 5–15 subreddits or communities, and 3–5
    creators they admire. Offer to suggest a starting list for their niche, and mark
    anything you suggested so they can check it.

Then show a **one-screen summary** and ask: "Shall I set up the team with this?" Make
any corrections they ask for, and go ahead only on a yes.

## 2. Save the profile

Write `brand/profile.md` with every answer under clear headings (Brand, Pillars,
Series, Audience, Voice, Base rules, Politics, Kids, Look, Products and goals,
Platforms, Outreach, Research seeds), plus the date. From now on, **every skill reads
`brand/profile.md` first**. Add that line to each skill's "Your own results come
first" section, or its opening section.

## 3. Rewrite the team

Go through **every** file below. Replace Red Tie Dad's specifics with the owner's,
keeping each skill's structure, safety rules and authority unchanged:

| What to replace | Where it appears |
|---|---|
| "Red Tie Dad", and the brand description | all skills, the README, the dashboard |
| "Dad, can you…" and series wording | pitch, the PM, caption and sound research, trend forecast, pulse, reply writer, media kit |
| The pillars (fatherhood, virtue, conservative values) | all research skills, trend forecast, pulse, collaborator and opportunity scouts, media kit |
| Hashtag lists | niche, sound and caption research, trend forecast |
| Subreddit lists | conversation-pulse (remove the political rows if politics is "stay out") |
| Golden rule and brand-fit criteria | pitch, critic, objective, PM, scouts, outreach critic |
| Merch references (ties, ebook) | pitch, the PM, media kit |
| Kids-on-camera defaults | pitch, critic, PM |
| Colors and logo | the dashboard (`dashboard/index.html`: CSS variables, the logo SVG, text) |
| Region (default United States) | research skills, trend forecast |

Files: `.claude/skills/*/SKILL.md` (all 21), `.claude/skills/shared/*.md`,
`.claude/skills/README.md` and `dashboard/index.html`.

**Never weaken these, whatever the owner says:** read-only browsing, stopping at
CAPTCHAs, no scrapers or downloads, never inventing numbers, Claude drafting while
the owner sends, the outreach caps and email law, the privacy rules, the
misinformation and tragedy rules for current events, and the binding-rule authority of
the performance reviewer and relationship tracker. The owner can make rules
*stricter*, never looser.

**Reset the data:** move any existing `research/`, `ideas/`, `performance/`,
`outreach/` and `production/` contents to `archive/<date>/`. Don't delete them.
Then start each folder empty. Remove any old logo files if the owner gives a new
one.

## 4. Check

- Search every file for leftovers: `Red Tie Dad`, `Dad, can you`, `tie`, `golden
  rule` (unless they chose it), `#dadtok`, `r/daddit`, and the old colors `#B3121B` and
  `#1F1F1F`. Fix every hit that doesn't belong.
- Check every skill still has its frontmatter (`name`, `description`), and that each
  description mentions the new brand where the old one did.
- Open the dashboard and check that it loads without errors.
- Show the owner a summary: the files changed, anything you suggested that they should
  check (seed lists, the series name), and their first three commands:
  1. "Director, run the week."
  2. "Run the conversation pulse."
  3. "Outreach manager, plan the week." (after they've posted 5 videos)

Offer to commit the branch and merge it into their main branch.
