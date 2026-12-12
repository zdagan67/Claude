---
name: tiktok-caption-research
description: Look at the first ~200 "most relevant" TikTok videos for dad talk, conservative dads and virtuous living, and note what each post says - the caption, on-screen text, hook, and hashtags - then find the hook and hashtag patterns that work for the Red Tie Dad account. Use when the user asks what popular videos in this niche write in their posts, what hooks they use, which hashtags they use, or for caption and hashtag ideas based on what's working.
---

# TikTok caption research: what top posts in the niche say, hook and tag

Goal: for the first ~200 videos TikTok shows under **Top / most relevant** for the
niche's hashtags, note **what the post says** (written caption and on-screen text),
**the hook**, and **the hashtags**, then turn the patterns into caption, hook and
hashtag guidance for Red Tie Dad: a calm, golden-rule dad who teaches life skills
and character ("Dad, can you…").


## Your own results come first

Before anything else, read `performance/lessons.md` and `performance/log.md` if they
exist (written by `video-performance-review`). **Binding rules** there are
mandatory, and **lessons** are strong guidance. The account's own baselines beat
the niche's typical numbers. In the playbook, say which hooks, captions and hashtags have worked or failed on Red Tie Dad's own videos.

## 0. Connect to TikTok

**Read `.claude/skills/shared/tiktok-browsing.md` in full first.** It covers the
one-time setup, loading the Claude in Chrome tools, where everything is on
TikTok's pages, the shared collection file, pacing, safety rules and where results
are saved. Follow its "Start of every run" steps. If Claude in Chrome isn't
connected, stop and send the user to its setup section.

## Rules

- **Read only.** No logging in, following, liking, commenting, saving, sharing or
  messaging. If a login wall appears, close it or ask the user to sign in themselves.
- **On a CAPTCHA, bot check or "too many requests", stop** and ask the user, or
  slow down. Never get around it, never write scrapers, never download videos.
- Browse at a human pace, one search or page at a time.
- Record only the public post: link, @handle, caption, on-screen text, hashtags,
  the counts shown. Quote captions briefly when they're long (the first ~150
  characters plus the hashtags). Don't record commenters' names or personal details.
- Never make up a number or quote. Leave a field blank if it isn't shown.

## 1. Hashtags to search

Search each one on tiktok.com and keep TikTok's default **Top** (most relevant)
order. Don't re-sort it. Take roughly the first 10–15 of each until you have
**200 unique videos**:

1. **Dad talk:** #dadtalk #dadadvice #dadtok #fatherhood #dadlife #girldad
   #boydad #raisingboys #thingsmydadtaughtme
2. **Conservative dads:** #conservativedad #traditionalvalues #christiandad
   #biblicalmanhood #faithandfamily #conservativefamily
3. **Virtuous living:** #virtue #integrity #stoicism #gentleman #howtobeaman
   #character #goldenrule #selfdiscipline
4. **Teens looking for role models** (the main audience: 16- and 17-year-olds, see
   `brand/voice-profile.md`): #adviceforteens #teenadvice #lifeadvice #adviceforyoungmen
   #youngmen #rolemodel #booksforyoungmen #booktok #highschool #seniortips #firstjob
   #collegeadvice. These are new and untested: note which ones actually lead to advice
   videos teens watch, and drop the rest next time.

Note the date, the region, and whether you were logged in, since all three change
the results.

## 2. Record for each video

Write each video to the shared collection file `research/collection-YYYY-MM-DD.csv` first (reuse today's or yesterday's if it exists; see the guide), then fill in this skill's own columns in its spreadsheet.

| Field | Notes |
|---|---|
| # / Searched hashtag / Position | Where it came from |
| URL, creator | Full tiktok.com link, @handle |
| Views, likes, comments, shares, saves | As shown |
| Posted, length | Date, seconds |
| Caption text | The written caption minus the hashtags (shortened if long) |
| On-screen text | Text overlaid in the first seconds, if any |
| Hook | The first thing that grabs you: the on-screen text, or the caption's first line, or the first spoken words if captions show them. Note which source it came from. |
| Hook type | Question, "POV:", list ("3 things…"), "My dad always said…", direct address ("Son, …"), bold claim, story opener, how-to promise, emotional statement |
| Call to action | E.g. "send this to your dad", "follow for part 2", "comment 'in'", or none |
| Hashtags | Every hashtag, in order, as written |
| Hashtag count | Number of hashtags |
| Emoji use | None, light (1–2), heavy |
| Topic | Fatherhood, character, life skill, style, marriage, faith, fitness, other |
| Tone | **Warm**, **Neutral** or **Combative** (outrage, mocking groups, culture-war ragebait) |

## 3. Analyze

- **Hooks:** the share of each hook type among all 200 and among the 50 most viewed,
  plus the 15 strongest hooks, quoted briefly, grouped by type.
- **Hook source:** whether the hook sits in on-screen text, the caption, or the spoken
  words, and which goes with higher views.
- **Captions:** typical length (short, a single line, a long story), and whether
  longer captions get more saves or comments.
- **Calls to action:** which ones appear most, and how often "send this to…"
  videos have high share counts.
- **Hashtags:**
  - The 30 most-used hashtags, with how often each appears and the average views
    of the posts using it.
  - The typical number of hashtags per post, and whether more hashtags go with more
    or fewer views.
  - How broad tags (#fyp #foryou #viral) mix with niche tags (#dadadvice #fatherhood).
  - Tag combinations that often appear together.
- **Tone:** how warm, neutral and combative posts compare on views.
- **Gaps:** topics that get high engagement but few posts. These are Red Tie Dad's
  openings.

Combative posts count in the stats, but the guidance should borrow only their hook
structure or format, never their message.

## 4. Deliver

1. **Spreadsheet** `tiktok-caption-research-YYYY-MM-DD.xlsx` (use the xlsx skill;
   CSV if unavailable). Sheet 1 has all 200 posts, sheet 2 the hashtag tally, sheet 3
   the hook types.
2. **A one-page report:** the method and its limits (the date, the region, logged-in or not,
   that this is a sample and not TikTok's ranking, that numbers change), the
   analysis, and a **Red Tie Dad caption playbook** with:
   - 15 hooks to try, in the brand's voice, built on the patterns that worked
     ("Dad, can you…" first)
   - 3 caption templates, each with a call to action
   - 3 ready-to-paste hashtag sets of 3–6 tags each, mixing broad and niche tags
   - hooks, phrases and tags to avoid
3. Save everything in `research/` (see the shared guide), send the user the report, and offer to commit and push.
