---
name: conversation-pulse
description: The weekly read (no memes or ragebait) on what people are saying outside TikTok about Red Tie Dad's pillars - traditional masculinity, virtue, fatherhood and parenting, and current events in society and politics. Reads public Reddit discussions (r/daddit, r/Fatherhood, r/stoicism, r/AskMen and others, across viewpoints) and checks the week's news from reliable outlets, then delivers a pulse report with the conversations that matter and sourced, respectful Red Tie Dad remarks on them. Use when the user asks what people are saying about masculinity, virtue, parenting or politics, what's happening this week, what to comment on, or for the weekly pulse.
---

# Conversation pulse: what people are saying this week

Goal: give Red Tie Dad a clear, honest picture of this week's conversations about
**masculinity, virtue, fatherhood and parenting, and current events**, so he can
add a calm, values-based voice to them, and know what to stay out of.

## Your own results come first

Read `performance/lessons.md` and `outreach/lessons.md` if they exist. Binding rules
apply to every remark you suggest.

## 0. Tools

- **Reddit:** read public posts through Claude in Chrome, following
  `.claude/skills/shared/tiktok-browsing.md` for its tab, pacing and safety rules
  (they apply to Reddit too). Allow `reddit.com` and `www.reddit.com` in the extension.
  If there's no browser, use web search restricted to reddit.com and say the read is
  partial.
- **News:** web search, plus the outlets' own pages in the browser if needed.

**Read only.** Never post, comment, vote, join, message or follow, even if logged
in. No scraping scripts or unofficial Reddit API tools. Stop at CAPTCHAs and ask
the user.

### Access check (do this once, before step 1)

Open `https://www.reddit.com/r/daddit/top/?t=week` once in the browser.

- **It loads:** go on with step 1.
- **Permission prompt or "not allowed" for this site in the extension:** ask the user
  to allow `reddit.com` and `www.reddit.com` in the Claude in Chrome settings, then try
  again **once**.
- **Blocked by the extension or the browser itself** (the site isn't available to
  Claude, a block page, or a refusal that no setting fixes): **don't try to get around
  it.** No old.reddit.com, mirrors, proxies, RSS or JSON tricks, other tools, or
  retries. Write `Reddit: blocked by browser on YYYY-MM-DD` at the top of the report,
  and use the **fallback** below.
- **A CAPTCHA, "you've been blocked" or a network error from Reddit:** stop, tell the
  user, and use the fallback for this run.

Note the result in `research/pulse/access.md` (the date and result), so next week's run
knows what to expect and the Director can list it under blockers.

### Fallback when Reddit can't be read

1. **Web search restricted to reddit.com** for each pillar, past week (e.g.
   `site:reddit.com daddit`, `site:reddit.com r/AskMen friendship`). Use only what the
   search results show (titles and snippets). Don't open pages the browser blocks.
2. **Other public discussion the browser can open:** comment sections under the
   week's top YouTube videos on fatherhood, masculinity and current events (read the
   top comments only), and the comments on Red Tie Dad's own TikToks (from
   `outreach/comments-*.md`, if they exist).
3. **The news,** as in step 2, which doesn't depend on Reddit.

Mark every pillar section that used the fallback as **"partial: Reddit unavailable"**,
and lower your confidence about what "people are saying" accordingly.

## 1. Read Reddit (the past 7 days)

In each community, open **Top → This week**, and skim **Hot**. Read the 10–15 top
posts and their top comments.

| Pillar | Communities |
|---|---|
| Fatherhood and parenting | r/daddit, r/Fatherhood, r/Parenting, r/beyondthebump (new parents), r/Mommit (for how moms see dads) |
| Masculinity | r/AskMen, r/AskMenOver30, r/MensLib, r/malementalhealth |
| Virtue and character | r/Stoicism, r/selfimprovement, r/getdisciplined, r/Christianity, r/TrueChristian, r/Catholicism |
| Marriage and family | r/Marriage, r/Advice |
| Politics and society | r/moderatepolitics, r/Conservative, r/politics, r/NeutralPolitics |
| Teens (the main audience) | r/teenagers, r/college, r/AskOldPeople (advice to the young), r/booksuggestions. Read public posts only, and never record any teen's username or personal details. |

**Read across viewpoints on purpose.** For masculinity, read both r/AskMen or
r/Conservative threads and r/MensLib. For politics, read conservative, liberal and
moderate subreddits. Say how each one leans in the report, because no single subreddit
speaks for the public.

For each pillar, note:
- **The recurring questions and struggles,** e.g. "dads asking how to talk to their son
  about porn", "men saying they have no friends"
- **Debates,** and what each side actually argues, stated fairly
- **Mood:** anxious, hopeful, angry, joking
- **Language people use:** phrases that could become hooks

**Privacy:** Reddit posts are often personal stories. **Paraphrase. Don't quote
whole posts, and never record usernames.** A short quote is fine for a phrase
that captures a mood. Link to the thread so the user can read it.

## 1b. Filter out memes and ragebait (strict)

Before anything goes in the report, **drop it** if it's any of these:
- **Memes and jokes:** image macros, shitposts, "starter packs", "tag yourself",
  joke threads, viral screenshots with no substance, or anything that only works as a
  punchline.
- **Ragebait:** posts built to make people angry. Signs include an outrage headline with
  no facts, "they want to destroy…", "you won't believe what [group] did", mocking or
  "owning" the other side, culture-war dunks, "men vs women" or "boomers vs Gen Z"
  fights, out-of-context clips, or a single story treated as proof about a whole group.
- **Callout and pile-on posts:** about a specific person, especially a private
  individual or a viral "main character" of the week.
- **Low-substance hot takes:** a strong opinion with no reasoning, no experience and
  no facts behind it.
- **Satire and unverified claims** presented as news.

**Signals to check on every post:**
- **Genuine:** a text post with a real question or story, long comments that give
  reasons or experiences, people replying to each other's points, and a calm title.
- **Meme:** mainly an image or a screenshot, the joke is the point, and comments are
  mostly one-liners.
- **Ragebait:** a provocative or absolute title ("all men…", "they're coming for…"),
  a link with no context, a lot of short angry replies, comments far outnumbering upvotes,
  and moderators locking the thread or posting warnings.

**Borderline posts:** if a post shows mixed signals, don't quietly use it or quietly
drop it. List it under **Borderline (not used)** in the report, with one line on why,
so the user can decide.

**Keep instead:** sincere questions, personal experiences shared in good faith,
thoughtful disagreement with reasons, practical advice, and news with real facts.
A topic can be heated and still pass, if the post itself is sincere and constructive.

If a big story only exists as ragebait this week, put it under **Stay out of it**
with one line on why. Never turn it into a hook. The **hooks and angles you write must
pass the same filter**: no meme formats, no "you won't believe", no outrage
framing, no dunking.

## 2. Check the week's news

Use web search for the past 7 days: top news on family and parenting policy, education,
men's mental health, faith and religion, and the major political stories (Congress,
the courts, elections, big cultural moments).

- Use **reliable outlets across the spectrum**: wire services (AP, Reuters) for facts,
  plus at least one source from the right and one from the left on contested stories.
- For each story: **what happened** (facts only, sourced), **why people disagree**
  (each side in a sentence), and the **date**.
- **Never state a contested claim as fact.** Separate what's confirmed from what's
  opinion. If outlets disagree on facts, say so.

## 3. Find the remark-worthy moments

Red Tie Dad speaks mainly to **teenagers looking for role models**, and to the parents
pointing them there. For every news or politics moment, give the **teen angle** (what it
means for a 16- or 17-year-old, and the decision or virtue it teaches) as well as the
parent angle. Moments that touch teens directly (phones and social media, school, first
jobs, college, money, who to look up to) score higher on relevance.


Pick the **5 best moments** for Red Tie Dad to speak to. Score each one 1–5 on:
- **Relevance:** it touches fatherhood, character or family
- **Timing:** people are talking about it now, and it'll still matter in 3–5 days
- **Value:** he can add something useful, not just one more opinion
- **Brand safety:** he can speak to it calmly, without picking a fight

For each one, write:
- **The moment:** 2–3 sentences, with sources or links
- **The Red Tie Dad angle:** frame it the way a good father would explain it to his
  kids, based on values like honesty, responsibility, respect and the golden rule.
  Speak to principles, not party lines.
- **Hook:** one line in his voice, e.g. "Dad, can you explain why everyone's
  arguing about ___?"
- **Format:** a short talking head, a stitch with a news clip (only if TikTok
  allows the stitch; never reupload other people's footage), or a "dinner table
  talk" style
- **Guardrails:** facts to check before filming, and the line not to cross

**Hard rules for politics and society:**
- No mocking, insulting or dehumanizing people or groups. Disagree with ideas, and
  respect people.
- No naming or targeting private individuals, including people from viral posts.
- No misinformation. Every factual claim comes from a cited, reliable source,
  checked on the day of filming.
- Tragedies (shootings, deaths, disasters): only words of compassion and practical
  help (how to talk to your kids about it). Never use them as an opening for
  political points or engagement.
- Elections: never tell people who to vote for, and nothing that could mislead
  about how, when or where to vote.
- Remind the user that TikTok bans political ads, and limits political content
  in paid promotion.

**Also list "Stay out of it" topics:** the week's stories where Red Tie Dad has
nothing useful to add, or where any take would just be ragebait.

## 4. Deliver

Save `research/pulse/pulse-YYYY-MM-DD.md` and send it to the user:

1. **This week in one paragraph**
2. **By pillar:** the top 3 conversations each, with their mood and the
   subreddits' lean noted
3. **The news:** the stories that matter for the brand, sourced
4. **The 5 remark-worthy moments** (each one passed the meme and ragebait filter): angle, hook, format and guardrails for each
5. **Stay out of it**, then **Borderline (not used)**
6. **Questions to answer:** real questions from Reddit worth a "Dad, can you…"
   video (paraphrased)
7. **Limits:** the date, which communities were read, logged in or not, and that
   Reddit isn't the general public

Offer: "Want the project manager to turn one of these into a filming brief?"
For a topical moment, remind the user that **timing matters**: film within 2–3 days.
