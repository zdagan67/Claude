---
name: collaborator-scout
description: Find TikTok creators who would be good collaborators for Red Tie Dad - aligned values, similar or slightly bigger size, engaged audience, no red flags - and score them. Use when the user asks who to collab with, for creators to partner with, duet or stitch, or for collaboration prospects. Part of the outreach team.
---

# Collaborator scout: finding the right partners

Read `.claude/skills/shared/outreach-rules.md`, `outreach/lessons.md` and
`.claude/skills/shared/tiktok-browsing.md` first. Needs Claude in Chrome.
Without it, stop and say so.

## 1. Where to look

- The creators who show up in the newest research (`research/collection-*.csv`,
  `research/tiktok-*`)
- The pillars' hashtag pages: dad and fatherhood, faith and family, virtue and
  character, life skills, and makers (woodworking, cooking, cars, grilling)
- Creators who commented on Red Tie Dad's videos (from `outreach/comments-*.md`)
- "Suggested accounts" on the profiles of creators who are a good fit

## 2. Check each candidate's public profile

Record: @handle, profile link, followers, the views on their last ~10 videos (from
the grid), how often they post, their main topics, their tone, and a business email
**only if they list one publicly in their bio**.

## 3. Score them (1–5 each)

| Factor | What it means |
|---|---|
| Values fit | warm, family-centered, golden rule |
| Audience overlap | dads, parents, people interested in self-improvement |
| Size match | ideally 0.5× to 5× Red Tie Dad's followers. Much bigger rarely replies yet |
| Engagement | views on recent videos compared with their follower count |
| Activity | posted in the last 2 weeks |
| Collab potential | they already do duets, stitches or collabs, or have an obvious joint idea |

**Red flags (any one rules them out):** ragebait or mocking groups, misinformation,
scandals, crude content, selling scams, and content aimed mainly at kids.

## 4. Deliver

Add each candidate to `outreach/prospects.csv` (columns: date, type=creator,
handle, link, followers, avg_recent_views, topics, tone, scores…, total,
red_flags, public_contact, collab_idea, status=new). Don't add duplicates:
update the existing row instead.

Report the **top 10**, each with one line on why they fit and **one concrete collab
idea** (e.g. a "dad vs grandpa teaches" duet, swapping life-skill videos, a stitch
reply). Also suggest **warm-up actions** for the user to take for 1–2 weeks before
reaching out: watch their videos and leave honest comments (the user writes and posts them).
