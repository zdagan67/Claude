# Free Claude Code (FCC) setup: free NVIDIA models for cheap jobs

**What this gets you:** a second, free way to run Claude Code, powered by
NVIDIA's free models, for simple text jobs. Your normal Claude app, and the
Red Tie Dad team in it, stays exactly as it is, on your Claude subscription.

> **Why two separate modes?** FCC can't send some jobs to Claude on your
> subscription and others to free models. Every job that goes through FCC goes to the
> free model, unless you add a paid Anthropic API key, which costs extra per use. So
> keep them apart: the **Claude app for the team**, and **FCC for cheap jobs**.

---

## Part 1: Get a free NVIDIA key (5 minutes)

1. Go to **build.nvidia.com** and create a free account (no card needed).
2. Open **build.nvidia.com/settings/api-keys**, click **Generate API key**, and
   copy it somewhere safe, like a note in your password manager.
3. Don't paste the key into chats, emails or files in your repository. It's private.

**How much you get:** NVIDIA's free tier is **rate-limited, not credit-based**.
It's around 40 requests a minute. Limits vary by model and are shown at the top right of
build.nvidia.com. It's meant for trying things out, so NVIDIA can change it at any time.
That's plenty for summaries and drafts. It isn't meant for running the whole team.

## Part 2: Install FCC on your Mac (10 minutes)

1. Open **Terminal** (press Cmd+Space and type *Terminal*).
2. Paste this line and press Enter:

   ```bash
   curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh
   ```

   I read through this installer. It installs FCC with Python's `uv` tool and adds its
   commands to your PATH. It doesn't use `sudo`.
3. When it asks which coding agents to set up, choose **Claude Code** only.
4. When it offers **RTK + Headroom** token optimization, choose **No** for now.
   You can add them later.
5. When it finishes, open **Free Claude Code** from your **Applications** folder.
   An icon appears in the menu bar at the top of the screen, and the **Admin** page opens.

## Part 3: Connect NVIDIA (2 minutes)

1. In the Admin page, open **Providers → NVIDIA NIM**.
2. Click **Add key**, paste your NVIDIA key, and click **Save**.
3. Open **Model Config**. Leave `MODEL` on the default NVIDIA model
   (`nvidia_nim/nvidia/nemotron-3-ultra-550b-a55b`), and leave the Fable, Opus, Sonnet
   and Haiku tiers on **None**, so everything in FCC uses the free model.
4. Click **Apply**.
5. Optional but recommended: turn on **Proxy Authentication** in Admin, so only your own
   apps can use FCC on your Mac.

## Part 4: Use it

**For cheap jobs:** open Terminal, go into your project folder, and start FCC's
Claude Code:

```bash
cd ~/Documents/Claude
fcc-claude
```

That's Claude Code running on the **free NVIDIA model**. Use it for:

| Good for FCC (free) | Keep in the normal Claude app |
|---|---|
| Summarizing a research file you already have | "Director, run the week" and anything that browses TikTok or Reddit |
| Tallying hashtags or tidying a spreadsheet | Project manager, critic, objective read, performance reviewer |
| First drafts of captions to polish later | All outreach drafts and the outreach critic |
| Sorting a pasted list of comments | Conversation pulse and anything political |
| Quick questions about your files | Anything you'd be upset to get wrong |

**For the team:** keep using the **Claude desktop app** as usual. FCC doesn't change it.

**Privacy:** free services can use what you send them to improve their models.
Don't send private information through FCC: no passwords, no family details, no
contacts from your outreach tracker.

## Stopping or removing it

- **Pause:** click the FCC menu-bar icon and choose **Quit**.
- **Remove completely:** quit FCC, then in Terminal run:

  ```bash
  curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/uninstall.sh" | sh
  ```

## If you sell the team

FCC uses the **AGPL** license. Don't copy FCC's code into the version you sell. Point
buyers to this guide so they install it themselves, as an optional extra.
