---
name: tiktok-trend-forecast
description: Spot the next rising TikTok trends in Red Tie Dad's three pillars - conservative politics, virtue, and parenthood - before they peak. Takes regular snapshots of TikTok's official Creative Center trend pages and the pillars' hashtag pages through Claude in Chrome, measures what is accelerating, checks the calendar for predictable moments, and delivers a ranked watchlist of the trends to jump on, each with a Red Tie Dad angle. Use when the user asks what's going to trend next, for upcoming or rising trends, what to get ahead of, or a trend forecast for their niche.
---

# TikTok trend forecast: what's about to rise in the three pillars

Goal: find the topics, hashtags, sounds and formats that are **rising fast but
haven't peaked** in Red Tie Dad's three pillars, so he can post on them early:

1. **Conservative politics:** values-based takes on family, faith, freedom,
   community and current events
2. **Virtue:** character, integrity, discipline, the golden rule, stoicism,
   being a gentleman
3. **Parenthood:** fatherhood, raising kids, life skills, family life

A trend is about **change over time**. One snapshot shows what's big. Two or more
show what's *growing*. This skill keeps snapshots and compares them.

## Your own results come first

Read `performance/lessons.md` and `performance/log.md` if they exist. **Binding
rules** apply to every angle you suggest. Read the last forecast in `research/trends/`
too, and score its predictions (step 5).

## 0. Connect to TikTok

**Read `.claude/skills/shared/tiktok-browsing.md` in full first** and follow its "Start
of every run" steps. All of its safety rules apply: read only, stop at CAPTCHAs,
no scrapers, no downloads, never invent a number. If Claude in Chrome isn't
connected, stop and send the user to its setup section. This skill deliberately uses
**only TikTok's own pages, through the browser. No third-party scraper, API or
script**, so the account stays safe.

## 1. Take a snapshot

Save it to `research/trends/snapshot-YYYY-MM-DD.csv` (one row per item, with columns:
date, source, item_type, item, pillar, rank, posts, views, label, region, period,
notes).

**A. Creative Center** (the main source: TikTok's own trend data)
`https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/pc/en`
- Region: the user's country (default United States). Period: record **7 days** and
  **30 days** separately.
- **Hashtags:** filter by the most relevant industry, when one is offered (e.g.
  family/parenting, education, news & entertainment), then also look at all industries. For each
  hashtag that fits a pillar, record its rank, posts, views, and any label such as
  "New to top 100" or a rank change arrow. Open its detail page to read the trend
  graph's direction (rising, flat or falling) and the audience age range, if shown.
- **Songs:** note any marked breakout, new or rising that show up on pillar content.
- **Top videos / creators:** note pillar-related ones and their formats.

**B. The pillars' hashtag pages** (`https://www.tiktok.com/tag/<tag>`)
Record each one's total views or posts, if shown, and the first ~12 videos in Top
order: views, the posting date, and the topic in a few words. That gives you
*what's being posted right now* on each tag. Start with:
- **Politics:** #conservative #conservativevalues #traditionalvalues #faithandfreedom
  #americanvalues #familyvalues #parentsrights
- **Virtue:** #virtue #integrity #stoicism #gentleman #discipline #character
  #goldenrule #selfimprovement
- **Parenthood:** #dadtok #fatherhood #dadadvice #girldad #boydad #raisingkids
  #parentingtips #lifeskills
- **Teens (the main audience, across all three pillars):** #adviceforteens #teenadvice
  #lifeadvice #adviceforyoungmen #youngmen #rolemodel #highschool #seniortips. For each
  trend, note whether teens are part of it, and give the teen angle as well as the parent one.

Add any new tags you meet more than twice in this run, and mark them `new`.

**C. Calendar** (no browsing needed)
List the dates in the next 6 weeks that predictably drive pillar content: holidays
(Father's Day, Mother's Day, Thanksgiving, Christmas, July 4th, Veterans Day,
Memorial Day), back-to-school and graduation season, New Year resolutions,
sports finals, and known political dates (elections, debates, major votes),
with sources for any date that isn't a fixed holiday.

## 2. Measure momentum

Compare with earlier snapshots in `research/trends/`:

- **Growth:** the change in posts and views per day since the last snapshot, for each
  hashtag
- **Acceleration:** whether growth is speeding up from snapshot to snapshot (needs 3+
  snapshots)
- **Rank movement:** Creative Center rank climbing, or "New to top 100"
- **Freshness:** the share of top videos on a tag posted in the last 7 days. A high share
  means it's active now.
- **Spread:** whether a topic shows up across 2–3 pillars, e.g. a parenting angle on a
  political story
- **Small creators breaking out:** videos from accounts with few followers but high
  views on a topic, a sign that the topic, not the creator, is carrying them

**With only one snapshot,** you can't measure growth yet. Use only the Creative Center's
own trend graphs and labels, and freshness. Call every prediction **low confidence**,
and tell the user to run this skill again in 3–4 days. Twice a week is ideal. Offer to
set a reminder with `send_later`, if that tool is available.

## 3. Score each candidate trend

Score 1–5 on:

| Factor | Meaning |
|---|---|
| Momentum | growing and speeding up |
| Room | not yet saturated, with few big creators on it so far |
| Timing | peaks soon (a calendar date or a rising graph) but not yet |
| Fit | suits the golden-rule, warm "Dad, can you…" brand |
| Angle | Red Tie Dad has a natural, honest take on it |

Drop anything with **Fit 1–2**, whatever its momentum.

**Rules for the politics pillar:**
- Angles are values-based and respectful: what a good father would teach his kids
  about the issue. Never mock or demonize people or groups, and never use ragebait.
- Don't state contested claims as fact. Anything about current events needs a
  reliable source the user can check before filming.
- Remind the user that TikTok doesn't allow political ads, and limits political
  content in branded or paid promotion. Organic posts are fine, but check TikTok's
  current rules before sponsoring or boosting anything political.

## 4. Deliver the forecast

Save it as `research/trends/forecast-YYYY-MM-DD.md` and send it to the user:

- **The method in one line:** the snapshots compared, the dates, the region, logged in or not
- **Top 5 trends to jump on,** each with:
  - the trend: hashtag, topic, sound or format, and its pillar or pillars
  - the evidence: numbers from the snapshots, cited
  - **confidence:** high, medium or low, with the reason
  - the window: post within N days, and why
  - **the Red Tie Dad angle:** a hook line in his voice and the format
- **Watchlist:** 5–10 trends that are early or uncertain, to check next time
- **Calendar:** the upcoming dates and a one-line idea for each
- **Fading:** pillar trends that are peaking or falling, to avoid starting now

Then offer: "Want the project manager to turn #1 into a filming brief?"

## 5. Score the last forecast

At the start of each run after the first, check the previous forecast's top 5: did
each trend grow, as predicted? Record a hit/miss tally in
`research/trends/accuracy.md`. Use it to calibrate confidence. If high-confidence
calls keep missing, lower them.

## Rules

- These are predictions, not promises. Always show confidence and evidence.
- Never invent numbers, ranks or labels. Leave blanks where the page shows nothing.
- Official TikTok pages through the browser only. No scrapers or unofficial APIs.
- Offer to commit and push the `research/trends/` files when done.
