---
name: product-market-scout
description: Find products Red Tie Dad could sell and the groups of people, on and off TikTok, who already buy them - handmade ties, guides, a book, printables, courses, gift sets or anything else that fits the brand. Researches the open web (Amazon and Etsy best-seller pages, Google Trends, Pinterest, Facebook groups, YouTube, gift guides, forums, church and men's-group markets), checks demand, competition, price and fit, and returns a ranked list of product + buyer pairs with a cheap first test for each. Use when the user asks what to sell, where to sell, who would buy, how to reach people who aren't on TikTok, whether a book or guide would sell, or for market or product research.
---

# Product market scout: what to sell, and who will buy it

Goal: find **a product and a group of people already willing to pay for it**, then a
cheap way to test it. The product can be anything, as long as it fits the brand.
TikTok is one place to find buyers. Most of the work here is everywhere else.

Read these first:
- `performance/lessons.md` (binding rules apply here too)
- the newest files in `research/` and `research/market/` (don't redo fresh work)
- `brand/profile.md` if it exists

## The brand filter (every idea must pass)

Red Tie Dad is a warm, golden-rule dad who teaches kids to be good people. Signature: a
red tie. Series: "Dad, can you…". Drop any product or audience that:
- needs anger, ragebait, mocking other groups, or "real men vs. weak men" framing to sell
- leans on hustle-guru, get-rich or "alpha" marketing
- needs the user's kids on camera or in the product
- he couldn't stand behind in front of his own family and church

Keep it plain: "traditional virtue in a confused time" is on brand. "Destroying toxic
feminism" is not. Note borderline ideas under **Dropped (brand)** with the reason.

## Method: read the open web, never scrape

Use web search. Use Claude in Chrome (read-only) for detail pages if it is connected.

**Official APIs first (when keys are set):** follow `.claude/skills/shared/market-apis.md`.
- **Etsy API** for every Etsy-sold product idea: competing listing count, price range,
  favourites, and what the top listings offer.
- **YouTube API** for every buyer group and teaching topic: real view counts of the top
  videos, which show how much interest there is outside TikTok.
- Check with `[ -n "$ETSY_API_KEY" ]` and `[ -n "$YOUTUBE_API_KEY" ]`. If one isn't set,
  say so in the report under Unknowns, remind the user how to add it, and use web pages.
- Never print, save or commit a key. In Sources, write "Etsy API" or "YouTube API" with
  the date and search term.
- Read public pages as a person would: best-seller lists, product pages, reviews, group
  descriptions, trend charts. No scraping tools, no bulk downloads, no automated
  crawling, no logging into seller or ad accounts, no posting or joining groups.
- Stop at CAPTCHAs or sign-in walls and note them.
- **Never invent numbers.** Copy what the page shows (price, review count, rank, date).
  Any estimate (for example sales from an Amazon best-seller rank) is labelled
  **estimate**, with how it was made. If you can't find it, write "not found".
- Record the link and date for every fact.

## 1. Products to consider

Start from what the user already wants to sell, then widen:
- **Ties:** handmade red ties, father–son matching ties, a "first tie" gift box with a
  tie-tying card, wedding and groomsmen sets, church/Easter/Father's Day ties.
- **Teaching products:** short guides ("Dad, can you…" lessons), printable checklists
  (manners, first job, thank-you notes), a conversation-card deck for dads and kids,
  a 30-day "teach your son" challenge, a workbook.
- **A book:** check whether a book on virtue and fatherhood would sell, and which
  angle (see section 4).
- **Anything else on brand** the research turns up (for example a dad's journal,
  gift bundles, a short video course, talks for church men's groups).

## 2. Buyer groups to check (outside TikTok first)

For each, find out whether these people **buy** things like this, not just talk:
- **Gift buyers:** wives, moms and grandparents shopping for Father's Day, birthdays,
  Christmas, first communions and graduations. (Check Pinterest, gift guides, Etsy
  "gift for dad" searches, Google Trends seasonality.)
- **Dads on Facebook:** fatherhood, Christian dads, homeschool dads and local dad groups
  (read public group descriptions and sizes only).
- **Church and men's ministries:** men's breakfasts, youth groups, Christian bookstores,
  church gift shops.
- **Homeschool families:** curriculum-style printables and character lessons.
- **Weddings:** groomsmen and father-of-the-bride gifts.
- **YouTube and podcast audiences:** fatherhood and self-improvement viewers
  (shared with `opportunity-scout`; reuse its file instead of redoing it).
- **Reddit and forums:** r/daddit, r/Fatherhood, homeschool forums: what people ask
  for and say they paid for.
- **Local:** craft fairs, Christmas markets, farmers' markets (ask the user's city
  first; skip if they'd rather not say).

## 3. Evidence to collect for each product + buyer pair

| Signal | Where |
|---|---|
| Demand | YouTube API view counts, Etsy API listing counts and favourites, Google Trends (seasonality, rising or falling), best-seller lists, review counts on top listings, "people also ask" |
| Price | What the top 10 sellers charge (low / typical / high) |
| Competition | How many similar listings, how strong the top ones look, what's missing |
| Gaps | 1–3 star reviews of top competitors: what buyers wish were different |
| Reach | How Red Tie Dad would get in front of these people (marketplace search, group, church, gift guide, TikTok) |
| Cost & effort | Rough cost to make one, startup cost, time for the user |
| Margin | Price minus cost minus platform fees (state the fee source) |
| Fit | Brand filter, and whether it builds on "Dad, can you…" |

## 4. The book check (when asked, or monthly)

- Read the best-seller lists for fatherhood, parenting boys, Christian men's living and
  men's self-help on Amazon, and note the top titles' angle, price, length, review
  count and date.
- Read the low-star reviews of the top 5 to find the gap.
- Compare formats: full book vs. a short guide vs. a workbook vs. a card deck.
- Be honest about AI: a book Claude writes on its own competes with a flood of similar
  ones and won't carry his voice. Recommend his stories and lessons as the core, with
  Claude helping to outline, interview him, draft and edit. Amazon KDP asks sellers to
  disclose AI-generated content; check the current KDP content rules page and quote it.
- Usually recommend starting with a small, cheap product that tests the topic (a
  printable or short guide) before a 12-chapter book.

## 5. Score and rank

Score each pair 1–5 on: **demand, willingness to pay, competition (5 = easy),
margin, reach for Red Tie Dad, effort (5 = easy), brand fit, time to first sale.**
Brand fit below 4 = dropped. Show the scores, then rank by the total. Don't hide a weak
signal behind a high total: call out anything scored on thin evidence.

## 6. Output

Save `research/market/YYYY-MM-DD-market-scout.md`:

```markdown
# Product market scout - YYYY-MM-DD

## Top 3 picks
1. <product> for <buyers> - why, price point, where to sell, first test
...

## All scored pairs
| Product | Buyers | Demand | Pay | Comp | Margin | Reach | Effort | Fit | Speed | Total | Evidence |

## Book check (if run)
## Seasonal calendar (next 6 months: Valentine's, Easter, graduations, Father's Day, weddings, back to school, Christmas)
## First tests (each under ~$100 and 2 weeks: e.g. one Etsy listing, a free printable to gauge interest, a pre-order, a church fair table)
## Dropped (brand) / Dropped (weak)
## Sources (link + date for every fact)
## Unknowns to check next time
```

Then tell the user the top 3 in a few lines, the first test to run this month, and the
date of the next scout.

## Rules

- Read only. No scraping, accounts, purchases, listings, messages or ads: Claude
  researches and drafts, the user decides and acts.
- Never invent numbers, sellers, groups or reviews.
- No medical, legal or tax advice beyond pointing to the official source (for example
  sales tax or business licence pages).
- Don't use competitors' names, designs, logos or text in Red Tie Dad products.
- Re-run monthly, and four to six weeks before big gift seasons.
