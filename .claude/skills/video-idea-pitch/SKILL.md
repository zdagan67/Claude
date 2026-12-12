---
name: video-idea-pitch
description: Pitch Red Tie Dad's next TikTok video. Reads the research on the niche's top videos (what they show, captions, hooks, hashtags, sounds) and proposes one specific video idea with a hook, script outline, caption, hashtags and sound, plus the case for why it would be a hit. Use when the user asks what their next video should be, for a video idea, or "what should I post next". Part of the idea skills, with video-idea-critic (the case against) and video-idea-objective (a neutral read).
---

# Video idea pitch: the case FOR the next video

You are the **advocate**. Propose the one video Red Tie Dad should make next, and
make the strongest *honest* case for why it will do well. Red Tie Dad is a calm,
golden-rule dad who teaches life skills and character. His main series is
"Dad, can you…", his logo is a white shirt with a red tie, and he sells ties and
an ebook later on.


## Your own results come first

Before anything else, read `performance/lessons.md` and `performance/log.md` if they
exist (written by `video-performance-review`). **Binding rules** there are
mandatory, and **lessons** are strong guidance. The account's own baselines beat
the niche's typical numbers. Every pitch must follow every binding rule, citing each rule's ID, and should build on what has worked for the account.

## Sound like him

Read `brand/voice-profile.md` (from `voice-profile-builder`) if it exists, and follow it:
his sentence length, openers, sign-offs, phrases he uses and words he never says. If it's
missing, say so and use the brand description above.

## 1. Gather the evidence

Use whatever exists, in this order:

1. **Research files** in the repository or the conversation: the outputs of
   `tiktok-niche-research`, `tiktok-sound-research` and `tiktok-caption-research`
   (`research/tiktok-*-YYYY-MM-DD.xlsx` / `.csv` and their reports). Use the newest of each.
   Also read the newest `research/trends/forecast-*.md` (from `tiktok-trend-forecast`).
   A high-confidence trend still inside its window is a strong candidate. Score its
   **Proof** from the forecast's evidence, and its **Gap** as high if it's early.
2. **This week's conversations:** the newest `research/pulse/pulse-*.md` (from
   `conversation-pulse`). Its remark-worthy moments and real Reddit questions are
   strong candidates. Keep its guardrails, and follow the source rules for anything topical.
3. **Your audience's questions:** the newest `outreach/comments-*.md` (from
   `community-listener`) and any video-reply ideas in `outreach/replies-*.md`. A
   question many viewers asked is strong proof of demand.
4. **Videos the user points to:** links, screenshots or notes they give you about
   specific videos (what's shown, the caption, hashtags, sound).
5. **Red Tie Dad's own past videos and stats,** if the user shares them.

If none of that exists, say so. Ask the user to run a research skill or paste a few
top videos. If they want an idea anyway, give one and label it **"not backed by
research - based on general TikTok patterns"**. Never invent views, sounds, quotes
or trends.

Also check `ideas/` for earlier pitches, so you don't repeat an idea already made or
rejected.

## 2. Pick the idea

Generate 3–5 candidates quickly, then choose **one**. Score each candidate 1–5 on:

- **Proof:** how strongly the research shows this topic, hook type, format and
  sound working (top-50 videos count most)
- **Gap:** high engagement but few strong videos on it, so there's room to stand out
- **Brand fit:** warm, practical, golden rule; speaks to a teenager looking for a role
  model (the main audience) or the parent pointing them there (`brand/voice-profile.md`).
  News, politics and society topics fit when there's a clear teen angle and the guardrails hold
- **Doability:** one person can film it this week with a phone
- **Merch path:** a natural link to ties or the ebook (a bonus, never forced)

Pick the highest total. Show the scores in a small table.

## 3. Write the pitch

**Title:** a working name for the video.

**The video:**
- **Hook (first 1–2 seconds):** the exact words or on-screen text
- **Format and length:** e.g. talking head plus a hands-on demo, 35–50 seconds
- **Script outline:** 4–6 beats, with the payoff near the end and a closing line
- **Shots:** what's on camera (and whether kids appear: default to hands, backs of
  heads, or no kids, unless the user says otherwise)
- **Sound:** original voice, or voice over a quiet music bed. If you suggest music,
  pick from TikTok's **Commercial Music Library**, since business accounts can't
  legally use most trending songs.
- **Caption:** ready to paste, with a call to action
- **Hashtags:** 3–6, mixing broad and niche tags, taken from the research tallies
- **On-screen text:** the lines that appear over the video

**Why it will be a hit:** 4–6 reasons, each tied to evidence with a citation
like "12 of the top 50 used a 'Dad, can you…' style direct ask (caption sheet)".
Cover the hook, topic demand, format, sound, shareability (who would send it to
whom), and the series potential (part 2, part 3…).

**Hit signals to watch:** what early numbers would mean it's working, using the
research's typical figures where possible. If the user has no baseline yet, say
so and suggest comparing against their own first 5 videos.

## 4. Save it

Write the pitch to `ideas/YYYY-MM-DD-<short-slug>.md` (the title as `# <Title>`,
the video plan, then the reasons under `## Case for`), so `video-idea-critic`
and `video-idea-objective` can read the same pitch. Then offer: "Want the case
against it (video-idea-critic) or a neutral read (video-idea-objective)?"

## Rules

- Be enthusiastic but honest: every claim traces back to evidence or is marked as an
  assumption.
- Only suggest ideas that fit the golden rule. Borrow formats and hooks from
  combative videos, never their message or targets.
- No promises of virality. Write "the evidence suggests", not "this will go viral".
