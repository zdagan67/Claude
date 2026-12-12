# Red Tie Dad skills

## Setup for the TikTok skills (once, on your computer)

1. Install the **Claude desktop app** and the **Claude in Chrome** extension, and sign in to both.
2. In the extension, allow `tiktok.com`, `www.tiktok.com`, `ads.tiktok.com`, `reddit.com` and `www.reddit.com`.
3. Open this repository in the desktop app, on the **main** branch. It pulls the latest skills each time you open it, and the director pushes each week's work back.
4. Optional: sign in to TikTok in Chrome (needed only so the performance reviewer can read your TikTok Studio).

Full details and the browsing rules are in [`shared/tiktok-browsing.md`](shared/tiktok-browsing.md).
Research output goes in `research/`, ideas in `ideas/`, scripts in `scripts/`, results in `performance/`, cross-posts in `distribution/`, and the voice profile in `brand/`.

## Class 1: Research (needs Claude in Chrome)

| Skill | What it does |
|---|---|
| `tiktok-niche-research` | Top ~100 videos in the niche by views, and why they worked |
| `tiktok-sound-research` | The sounds and spoken content of 200 "most relevant" videos |
| `tiktok-caption-research` | The captions, hooks and hashtags of 200 "most relevant" videos |
| `conversation-pulse` | Weekly read of Reddit (across viewpoints) and the news on masculinity, virtue, parenting and politics, with 5 sourced, respectful moments to speak to |
| `product-market-scout` | Off-TikTok too: finds products that fit the brand (ties, guides, a book, printables, anything) and the groups of people who already buy them, with a cheap first test for each. Monthly, plus before gift seasons. Read-only web research plus the official Etsy and YouTube APIs (optional free keys, see `shared/market-apis.md`), no scrapers. |
| `tiktok-trend-forecast` | Snapshots TikTok's official trend pages twice a week and flags what's rising in conservative politics, virtue and parenthood, with a Red Tie Dad angle for each. Official pages only, no scrapers. |

## Class 2: Ideas (works anywhere, reads the research files)

| Skill | Role |
|---|---|
| `video-idea-pitch` | The advocate: proposes your next video and why it would be a hit |
| `video-idea-critic` | The critic: the strongest honest case for why it's a bad idea |
| `video-idea-objective` | The referee: neutral facts, what's known and unknown, and a test to settle it |

Each idea is saved in `ideas/YYYY-MM-DD-<slug>.md` with three sections:
`## Case for`, `## Case against`, `## Objective read`.

## Class 3: Decision

| Skill | Role |
|---|---|
| `video-project-manager` | Runs pitch → critic → objective, then decides. Approve: a filming brief for you. Revise: the pitch is redone from the critique and reviewed again (3 rounds max). Then runs the script stage (at least 3 rounds) until the script is honed. |
| `video-performance-review` | Same authority as the PM. Reviews each posted video at 2 and 7 days against the brief, and writes lessons and **binding rules** to `performance/lessons.md`. Every other skill reads them first, and the PM can't approve a pitch that breaks one. |

## Class 3b: Script (works anywhere, reads the week's research)

| Skill | Role |
|---|---|
| `video-script-writer` | Writes the word-for-word script (spoken lines, on-screen text, shots, timing) from the approved brief and this week's research |
| `video-script-objective` | The referee: the script by the numbers against the research and the brief, and a test to settle it |
| `video-script-advocate` | The optimist: the strongest honest case for why the script will work, and the lines to protect |
| `video-script-critic` | The critic: where viewers will swipe away and why the script will fail, with the rewrite for each fix |

Also on the video team: `voice-profile-builder` captures how Red Tie Dad really talks (from
a short interview and his real transcripts) in `brand/voice-profile.md`. Every writer follows
it and the script critic checks against it. The project manager decides when to build or
update it.

The **project manager** runs the loop: writer → objective → why it will work → why it
will fail → PM decision. It always revises in rounds 1 and 2, so every script gets
**at least 3 rounds**, then approves once it's honed (6 rounds at most). Scripts are
saved in `scripts/YYYY-MM-DD-<slug>.md`.

## Class 6: Distribution (Claude drafts, you post)

| Skill | Role |
|---|---|
| `content-repurposer` | Worker: turns a posted TikTok into Instagram Reels, YouTube Shorts, Facebook Reels, a Pinterest pin and a newsletter section, each written for its platform, with the clean-file and music-rights checks |
| `daily-post-maker` | Worker: a picture post a day on the week's topic (quote cards and short carousels in the brand colors), every quote checked against a reliable source, rendered with Chrome |
| `distribution-manager` | Project manager, same authority as the video PM: picks at most 2 videos a week, checks and approves every version, hands you "Post these", and logs which platforms work in `distribution/results.md` |

## Class 5: Outreach (Claude drafts, you send)

| Skill | Role |
|---|---|
| `community-listener` | Reads comments on your videos: top questions, replies to make, trolls to ignore |
| `reply-writer` | Drafts warm replies and video-reply ideas for you to post |
| `collaborator-scout` | Finds and scores creators with the same values to collab with |
| `opportunity-scout` | Podcasts, local press, groups, seasonal roundups, Reels and Shorts |
| `outreach-writer` | Personal DMs and pitches, plus one follow-up each |
| `media-kit-builder` | Your one-page media kit, with real numbers only |
| `outreach-critic` | Checks every draft for honesty, tone, length and the rules |
| `outreach-manager` | Same authority as the PM: picks targets, caps volume, approves and hands you "Send these" |
| `relationship-tracker` | Same authority as the reviewer: logs everything and writes the outreach binding rules |

Rules for the whole team: [`shared/outreach-rules.md`](shared/outreach-rules.md). Files go in `outreach/`.

## Class 4: Operations

| Skill | Role |
|---|---|
| `director-of-production` | Runs everything with one command: due reviews first, then the trend forecast and research refresh (when stale), then the project manager, then the distribution manager. Keeps `production/board.md` and gives you one weekly briefing with a to-do list. Decides what runs and when, but never overrules the PM or the binding rules. |

**One command:** *"Director, run the week."* (Monday is the full run, Wednesday is outreach, Thursday is trends plus any due reviews.)

Typical flow: research → *"Project manager, decide my next video."* → the script is honed over 3+ rounds → film and post → the distribution manager cross-posts it → *"Review my video"* at 2 days and 7 days → the lessons feed the next research and decision.

## Dormant (not loaded)

| Skill | Role |
|---|---|
| `../skills-dormant/brand-onboarding` | For a sellable copy: interviews a new owner and rewrites the whole team for their brand. Switch it on by moving the folder into `.claude/skills/`. |
