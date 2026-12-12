---
name: tiktok-niche-research
description: Find and analyze the ~100 most popular TikTok videos about traditional masculinity, conservative values, fatherhood, and living virtuously, then turn them into lessons for the Red Tie Dad account. Use when the user asks for top, viral, most-viewed or trending TikToks in this niche, competitor or creator research, what's working on TikTok for men's/dad/virtue content, or ideas for their next videos based on what's popular.
---

# TikTok niche research: top videos on manhood, fatherhood and virtue

Goal: build a ranked list of the ~100 most-viewed TikTok videos in this niche, then
explain *why* they worked so the user (Red Tie Dad: a calm, golden-rule dad who
teaches life skills and character, "Dad, can you…") can learn from them.

TikTok publishes no official "top 100" for a topic. The list is the best
approximation from what can be seen publicly. Say so in the deliverable.


## Your own results come first

Before anything else, read `performance/lessons.md` and `performance/log.md` if they
exist (written by `video-performance-review`). **Binding rules** there are
mandatory, and **lessons** are strong guidance. The account's own baselines beat
the niche's typical numbers. In the report, compare the niche's top videos with Red Tie Dad's own results, and search more deeply on the topics and formats the lessons flag.

## 0. Connect to TikTok

**Read `.claude/skills/shared/tiktok-browsing.md` in full first.** It covers the
one-time setup, loading the Claude in Chrome tools, where everything is on
TikTok's pages, the shared collection file, pacing, safety rules and where results
are saved. Follow its "Start of every run" steps. If Claude in Chrome isn't
connected, stop and send the user to its setup section. Without it, you may still use the web-search fallback (step 2b), but say clearly that it's partial.

## Rules

- **Read only.** Don't log in, sign up, follow, like, comment, share, save or message
  anyone, and don't download videos. If TikTok shows a login wall, close it or keep
  browsing logged out. If that fails, ask the user to sign in themselves.
- **Don't get around blocks.** On a CAPTCHA, "too many requests" or a bot check,
  stop and ask the user to solve it, or slow down. Never write scrapers or scripts
  against TikTok, and never use third-party scraping services.
- Pace yourself: browse like a person, one search or page at a time.
- Record only public info: video URL, creator handle, caption, numbers on the page.
  Don't collect commenters' names or any personal details.
- Never make up numbers. If a count isn't visible, leave it blank.

## 1. Search terms

Use these hashtags and phrases, and add any good ones you discover along the way:

- **Manhood and character:** #traditionalmasculinity #gentleman #gentlemanrules
  #howtobeaman #masculinity #discipline #selfimprovement #stoicism #virtue
  #integrity #oldschoolvalues "how to be a good man"
- **Fatherhood:** #dadtok #fatherhood #dadadvice #dadlife #girldad #boydad
  #raisingboys "things my dad taught me" "dad, can you"
- **Life skills:** #lifeskills #dadhowto #mensstyle #howtotieatie #handyman
  #manners
- **Values and faith:** #conservative #traditionalvalues #biblicalmanhood
  #christianmen #family #marriageadvice #goldenrule
- **Teens looking for role models** (the main audience: 16- and 17-year-olds, see
  `brand/voice-profile.md`): #adviceforteens #teenadvice #lifeadvice #adviceforyoungmen
  #youngmen #rolemodel #booksforyoungmen #booktok #highschool #seniortips #firstjob
  #collegeadvice. These are new and untested: note which ones actually lead to advice
  videos teens watch, and drop the rest next time.

## 2a. Collecting with a browser

1. **TikTok Creative Center** (ads.tiktok.com/business/creativecenter, under
   "Trend Discovery"): for each hashtag that's listed, note its total posts and
   views, and open the top videos it shows. Set the region to the user's country
   (ask if unknown; default United States) and the time range to the longest
   one offered.
2. **TikTok search** (tiktok.com/search?q=…): for each term, open the **Videos**
   tab. If the filters are offered, sort by **Most liked** and set the date posted to
   **All time**. Collect the top ~15–20 results per term.
3. Open each candidate's page to read its exact numbers: views (play count), likes,
   comments, shares, posting date, length.
4. Save candidates to the shared collection file as you go (see the guide). Aim for **~200 candidates**, then remove duplicates and anything off-topic
   (off-topic means not about manhood, fatherhood, character, life skills or values).

## 2b. Collecting without a browser (fallback)

Use web search for terms like `most viewed TikTok "dad advice"`, `viral TikTok
gentleman rules`, and articles that list top creators in the niche. Record only
videos you have a real link for, and mark every view count as "reported by [source],
[date]". Expect far fewer than 100. Say how many you found rather than padding the list.

## 3. Record for each video

| Field | Notes |
|---|---|
| Rank | By views, highest first |
| URL | Full tiktok.com link |
| Creator | @handle and follower count if shown |
| Caption / hook | The first line or the first words spoken, as close to verbatim as you can |
| Views, likes, comments, shares | As shown, e.g. 12.4M |
| Posted | Date |
| Length | Seconds |
| Format | Talking head, skit, tutorial, storytime, voiceover + B-roll, duet/stitch, slideshow, other |
| Topic | Fatherhood, character, life skill, style, marriage, faith, fitness, other |
| Tone | **Warm** (encouraging, practical), **Neutral**, or **Combative** (outrage, mocking groups, culture war, ragebait) |
| Why it worked | One line: the hook, emotion, or payoff |
| Red Tie Dad takeaway | One line: what to borrow, or "avoid" for combative ones |

Be honest when you mark tone. Combative videos stay in the ranking, since they're part of
what's popular, but the takeaway should name only the format or hook worth borrowing,
never the message. The brand is built on the golden rule.

## 4. Analyze

Using the full list, work out:

- **Formats:** which ones show up most in the top 25 and the top 100
- **Hooks:** the 10 strongest opening lines, and the patterns behind them
  (question, "POV:", "things my dad…", a bold claim, "Dad, can you…")
- **Length:** the typical length of the top 25 videos
- **Topics:** which topics get the most views per video
- **Tone:** the split between warm, neutral and combative, and how warm videos rank
  next to combative ones
- **Creators to study:** 5–10 accounts with high views and a warm tone
- **Gaps:** topics with high demand but few strong videos. These are Red Tie Dad's
  opportunities.

## 5. Deliver

1. **A spreadsheet** with the ranked table (use the xlsx skill; a CSV if that isn't
   available), named `tiktok-niche-top-videos-YYYY-MM-DD.xlsx`.
2. **A short report** of one page or less: what you searched, when, which region, how
   many videos you found, the analysis from step 4, and **10 video ideas** for Red Tie
   Dad based on it, each with a hook line and format.
3. Note the limits: the date you collected, that numbers change, and that this is a
   sample of public results, not TikTok's official ranking.

Save everything in `research/` (see the shared guide), send the user the report, and offer to commit and push.
