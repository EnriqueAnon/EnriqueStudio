# Enrique Studio

**Play. Create. Explore.**

Enrique Studio brings together eight browser games and 122 tools. The static sunset banner on the homepage leads to two separate libraries, so visitors can jump straight into a game or search for a tool.

The site uses plain HTML, CSS and JavaScript. It runs on GitHub Pages without a build step, database or API keys.

## Explore the site

| File | What it contains |
| --- | --- |
| [index.html](index.html) | A static sunset banner with links to Games and Tools. |
| [games.html](games.html) | The arcade, including game controls and fullscreen support where available. |
| [tools.html](tools.html) | Eight categories with alphabetical tool lists, global search and a shareable URL for each tool. |

### Games

| Game | How to play |
| --- | --- |
| Kampung Life | Grow crops, keep hens and bring your neighbours together for a kenduri. |
| Last Train KL | Study the midnight carriage. Spot what changes across eight stops and discover three endings. |
| Mamak Empire | Pair roti with teh tarik, build a streak and open three branches in Rush or Relaxed mode. |
| RM10 to Millionaire | Work shifts, build businesses and reach RM 1 million in cash. |
| Lepak Fishing | Tap Cast, tap Hook, then hold to reel. Enable assisted reeling under Help. |
| Gerai Rush | Match food and drink orders in 60 seconds. Keep a streak going for bonus points. |
| Pasar Malam Tycoon | Start with RM250, buy stock, set prices and serve customers at a Malaysian night market. Reinvest your earnings in stall upgrades. |
| Neon Rush | Use the arrow keys or tap either side of the road to dodge barriers as traffic speeds up. |

### Tools

| Category | Examples |
| --- | --- |
| Business | Invoices, quotations, inventory and profit margins |
| Malaysia | Take-home pay estimates, stall costing and marketplace fees |
| Documents | PDF merging and splitting, text recognition and résumés |
| Design | Image resizing, palette generation and watermarking |
| Media | Audio conversion, video trimming and screen recording |
| Social | Threads formatting, thumbnails and engagement rates |
| Productivity | Focus timers, flashcards and Kanban boards |
| Lab | Experimental AI writing, transcription and background removal |

## Publish on GitHub Pages

1. If you downloaded a ZIP, extract it first.
2. Place all eight HTML files and this README together at the repository root. Keep the filenames lowercase for the HTML files.
3. Commit the files to the branch you want to publish, usually `main`.
4. In **Settings → Pages**, select **Deploy from a branch**, choose that branch and `/ (root)`, then save.
5. Once deployment finishes, open the URL shown in **Settings → Pages**. Check that both homepage buttons open their respective libraries.

If Pages already publishes from the same branch and folder, committing the updated files is enough.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Run locally

From the folder containing the HTML files, run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Press **Ctrl+C** in the terminal to stop the server.

To share a specific game or tool after deployment, append its path to the published site URL. Keep the repository name in the URL if the site uses one.

| Destination | Relative path |
| --- | --- |
| Kampung Life | `games.html#kampung` or open kampung.html offline |
| Last Train KL | `games.html#train` or open train.html offline |
| Mamak Empire | `games.html#mamak` or open mamak.html offline |
| RM10 to Millionaire | `games.html#rm10` or open million.html offline |
| Lepak Fishing | `games.html#lepak-fishing` or open lepak.html offline |
| Gerai Rush | `games.html#gerai-rush` |
| Pasar Malam Tycoon | `games.html#pasar-malam-tycoon` |
| Neon Rush | `games.html#neon-rush` |
| PDF merger | `tools.html?tool=pdf-merger` |
| Focus Timer | `tools.html?tool=focus-timer` |
| AI Lab | `tools.html?category=Lab` |

## Browser requirements and privacy

- **Storage** — Game progress, notes, trackers and preferences use browser storage. They do not sync across devices. Clearing site data removes them. Export important records where available.
- **Network access** — Some tools download third-party libraries or AI models on demand. The entire toolbox cannot run offline. Some system speech voices may also use online services.
- **Hardware** — The AI writing tools require WebGPU, sufficient device memory and a large initial model download. Short media clips and smaller images work best on mobile devices.
- **Permissions** — Recording requires browser permission. Use HTTPS or localhost when testing features that require a secure context.

## Known limitations

Word conversions focus on text and may lose formatting. PDF compression rasterizes pages, which removes selectable text, links and forms. Keep the original file.

Malaysian payroll, tax and finance tools provide estimates based on supplied inputs. Check applicable rates and schedules with [KWSP](https://www.kwsp.gov.my/), [PERKESO](https://www.perkeso.gov.my/) and [HASiL](https://www.hasil.gov.my/) before relying on the results.

## Release checks

Before publishing changes, test the navigation on desktop and mobile, launch all eight games, and reopen a tool from its direct URL. Check at least one file export and one model download on a compatible device.

To report a bug, include the page URL, browser, device, steps to reproduce and expected result. Use sample data instead of private files or financial records.
