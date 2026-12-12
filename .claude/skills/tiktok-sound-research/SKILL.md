---
name: tiktok-sound-research
description: Study what the top ~200 "most relevant" TikTok videos for dad talk, conservative dads and virtuous living sound like - the music or original audio they use, and what's said in them (from captions and transcripts) - and turn that into audio and script guidance for the Red Tie Dad account. Use when the user asks what sounds, songs, audio, voiceovers or spoken hooks popular videos in this niche use, or to "listen to" videos in the niche.
---

# TikTok sound research: what the top videos in the niche sound like

Goal: for the first ~200 videos TikTok shows under **Top / most relevant** for the
niche's popular hashtags, record the **sound** (the music or original audio each
video uses) and **what is said** (the spoken hook and main points), then find the
patterns Red Tie Dad should use: a calm, golden-rule dad who teaches life skills
and character ("Dad, can you…").


## Your own results come first

Before anything else, read `performance/lessons.md` and `performance/log.md` if they
exist (written by `video-performance-review`). **Binding rules** there are
mandatory, and **lessons** are strong guidance. The account's own baselines beat
the niche's typical numbers. In the playbook, say which sound types have worked or failed on Red Tie Dad's own videos.

## What "listening" means here

Claude can't hear audio through a browser. It works from what TikTok shows on each
video's page:

- **The sound label** under the video: the song title and artist, or
  "original sound - @creator". Clicking it opens the sound's page, which shows how
  many videos use it.
- **Captions and transcripts:** TikTok's auto-captions or transcript (when the
  creator turned them on), on-screen text, and the written caption.
- **Text that describes the audio,** such as "voiceover", "#storytime", or lyrics shown on screen.

If a video has no captions or transcript, record its sound label and on-screen text
and mark spoken content as "not available". **Never download videos or audio** to
transcribe them: that breaks TikTok's terms, and the same goes for third-party
downloaders or scrapers. If the user wants a full transcript of one video, they can
play it and paste in the words, or ask the creator.

## 0. Connect to TikTok

**Read `.claude/skills/shared/tiktok-browsing.md` in full first.** It covers the
one-time setup, loading the Claude in Chrome tools, where everything is on
TikTok's pages, the shared collection file, pacing, safety rules and where results
are saved. Follow its "Start of every run" steps. If Claude in Chrome isn't
connected, stop and send the user to its setup section.

## Rules

- **Read only.** No logging in, following, liking, commenting, saving, sharing,
  messaging, or adding a sound to favorites. If a login wall appears, close it or
  ask the user to sign in themselves.
- **On a CAPTCHA, bot check or "too many requests", stop** and ask the user to
  deal with it, or slow down. Never get around it.
- Browse at a human pace, one search or page at a time.
- Record only public info about the video. Quote spoken lines briefly (a sentence
  or two each), never whole transcripts. Don't record commenters' names or
  personal details.
- Never make up a number, quote or sound name. Leave a field blank if it isn't shown.

## 1. Hashtags to search

Search each one on tiktok.com and keep TikTok's default **Top** (most relevant)
order. Don't re-sort it. Work down the list until you have **200 unique videos**,
taking roughly the first 10–15 of each:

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

Note the date, the region shown, and whether you were logged in, since all three
change what "most relevant" returns.

## 2. Record for each video

Write each video to the shared collection file `research/collection-YYYY-MM-DD.csv` first (reuse today's or yesterday's if it exists; see the guide), then fill in this skill's own columns in its spreadsheet.

| Field | Notes |
|---|---|
| # / Hashtag / Position | Which search it came from and where it appeared |
| URL, creator | Full tiktok.com link, @handle |
| Views, likes | As shown |
| Length | Seconds |
| Sound name | Exactly as labeled |
| Sound type | **Original voice** (talking, no music), **Voice + music bed**, **Trending song**, **Reused audio** (someone else's original sound), **Voiceover** (narration over clips) |
| Sound reuse | Number of videos using that sound, from its page, if shown |
| Music mood | Calm / piano, cinematic / epic, upbeat, emotional, hype / phonk, none |
| Opening line | The first spoken words or on-screen text, quoted briefly |
| Main points | 1–3 short bullets on what's said |
| Delivery | Calm and warm, intense or shouty, humorous, preachy, storytelling |
| Captions source | Auto-captions, transcript, on-screen text only, none |
| Tone | **Warm**, **Neutral** or **Combative** (outrage, mocking groups, culture-war ragebait) |

## 3. Analyze

- **Sound mix:** the share of each sound type among all 200 and among the 50
  most viewed. Do talking videos or music videos win in this niche?
- **Top sounds:** the 10–15 sounds that show up most, with how widely each is
  reused. Flag which ones suit a calm dad brand.
- **Music mood:** which moods go with the highest views, and whether
  calm or piano beds outperform hype music for warm content.
- **Opening lines:** the 15 strongest first lines, grouped by pattern (question,
  "POV:", "My dad always said…", a bold claim, a direct "son/daughter," address).
- **Delivery:** whether calm, warm delivery performs as well as intense delivery.
  Compare views for each.
- **Gaps:** topics that come up a lot but where the sound or delivery is weak. These are
  Red Tie Dad's openings.

Combative videos count in the stats, but the guidance should borrow only their sound,
pacing or hook structure, never their message.

## 4. Deliver

1. **Spreadsheet** `tiktok-sound-research-YYYY-MM-DD.xlsx` (use the xlsx skill; CSV
   if unavailable). Sheet 1 has all the videos, sheet 2 the sound tally.
2. **A one-page report:** the method and its limits (the date, the region, logged-in or not,
   that it's based on captions and labels and isn't audio playback, how many of the 200 had
   no captions), the analysis, and a **Red Tie Dad audio playbook** with:
   - when to talk with no music and when to add a quiet music bed
   - 5 sound or music styles to use, and 3 to avoid
   - 10 opening lines to try, in the brand's voice
3. Save everything in `research/` (see the shared guide), send the user the report, and offer to commit and push.
