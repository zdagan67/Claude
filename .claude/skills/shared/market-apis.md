# Official data sources for the product market scout

Two official, free APIs give the scout real numbers. Both are read-only here.
They're optional: if a key isn't set, the scout says so and uses web pages instead.

## Keys: where they live (never in the repo)

This repository is **public**. A key pasted into any file here is exposed to everyone.

On the Mac, put the keys in your shell profile, not in the repo:

```bash
open -e ~/.zshrc
# add these two lines at the bottom, save, then open a new Terminal window:
export ETSY_API_KEY="your-etsy-keystring"
export YOUTUBE_API_KEY="your-youtube-key"
```

Claude reads them as `$ETSY_API_KEY` and `$YOUTUBE_API_KEY` and must never print,
log, save or commit their values. Never paste a key into the chat.

## Etsy Open API v3

**Get a key (once):** sign in at etsy.com/developers, choose "Create a New App",
describe it as "Personal market research for my own shop, read-only", and wait
for approval (it can take a few days). Copy the **keystring**. If Etsy's docs say the
header needs `keystring:shared_secret`, store that whole value in `ETSY_API_KEY`.

**Use:** active listings for a search term, with the total count and prices.

```bash
curl -s -G "https://openapi.etsy.com/v3/application/listings/active" \
  -H "x-api-key: $ETSY_API_KEY" \
  --data-urlencode "keywords=red silk tie handmade" \
  --data-urlencode "limit=100" --data-urlencode "sort_on=score"
```

Record: `count` (how many competing listings), each listing's `price`
(`amount / divisor`, plus `currency_code`), `num_favorers`, `title`, `url`,
`creation_timestamp`. The API does **not** show sales numbers: don't guess them.
Favourites are a rough interest signal; label any conclusion from them as an estimate.

## YouTube Data API v3

**Get a key (once):** at console.cloud.google.com, create a project, enable
"YouTube Data API v3", then Credentials → Create credentials → API key. Restrict the
key to the YouTube Data API. It's free within a daily quota of 10,000 units.

**Use:** find videos on a topic (100 units per search), then get their real view
counts (1 unit per call of up to 50 videos).

```bash
curl -s -G "https://www.googleapis.com/youtube/v3/search" \
  --data-urlencode "part=snippet" --data-urlencode "type=video" \
  --data-urlencode "q=teaching my son manners" --data-urlencode "maxResults=50" \
  --data-urlencode "order=viewCount" --data-urlencode "key=$YOUTUBE_API_KEY"

curl -s -G "https://www.googleapis.com/youtube/v3/videos" \
  --data-urlencode "part=statistics,snippet" \
  --data-urlencode "id=ID1,ID2,ID3" --data-urlencode "key=$YOUTUBE_API_KEY"
```

Record: title, channel, published date, `viewCount`, `likeCount`, `commentCount`, link.
Budget: at most 20 searches per scout run (2,000 units), so the quota is never hit.

## Rules

- Follow each API's terms: read-only, within quota, no reselling the data, no storing
  more than the scout report needs (titles, numbers, links).
- On an error (401/403 key problem, 429 quota), stop that source, note it in the report,
  and carry on with web pages. Don't retry in a loop.
- No other APIs or tools without the user's say-so.
