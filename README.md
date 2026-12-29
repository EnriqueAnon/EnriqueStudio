# Enrique Studio

**Play. Create. Explore.**  
A Malaysian browser arcade and toolbox created by Enrique.

**109 games** · **122 tools** · **No account required**

Run a pasar malam stall, catch a midnight train or follow a forgotten film reel through Kuala Lumpur. The arcade brings together nine original games and 100 quick-play titles. The toolbox covers everyday tasks from preparing invoices to editing photos.

## Start here

| Open | What you'll find |
| --- | --- |
| [index.html](index.html) | Studio home |
| [games.html](games.html) | Originals, mini-games, search, favourites and the daily challenge |
| [kl.html](kl.html) | Kuala Lumpur Stories, Episode 01 |
| [tools.html](tools.html) | All 122 tools, including the experimental Lab |

These links point to files in the repository. To play, open the HTML files in a browser or visit the deployed GitHub Pages site. See [Run locally](#run-locally) for a local server.

## Featured game · Kuala Lumpur Stories

### Episode 01 — The Last Screening

Aina has found a film reel your mother left in a kopi tin in 1998. Across town, Kumar is about to take down the sign at Rex 88. Can you bring the neighbourhood together for one last screening?

Explore 12 fictionalised Kuala Lumpur districts, meet the people behind the shopfronts and play through 13 story scenes. Your choices lead to four possible endings. After the credits, the city stays open for deliveries, photography and home upgrades.

**First stop:** Choose **New game**, then **Walk to Aina**. When you reach the warung in Kampung Baru, tap the gold button again and choose the story option.

| Action | Touch | Keyboard |
| --- | --- | --- |
| Walk | Drag the left stick or tap a shop | WASD or arrow keys |
| Interact at a door | Gold button | E |
| Choose a destination | Map | M |
| Review your objective and postcards | Journal | J |
| Open the game menu | ☰ | Esc |

The mission banner starts a walk to the current goal. A delivery takes priority over the main story until you finish it or return the parcel from the menu. The map also offers an RM 3 train ride to your goal.

Use **Save slots** on the title screen to keep up to three stories. Start a different slot to explore another ending without erasing your first run.

## Enrique Originals

Append a route below to your published site address to share a game directly. Keep the repository name in the address when using a GitHub Pages project site.

| Game | What you do | Arcade route |
| --- | --- | --- |
| Kuala Lumpur Stories | Recover a film reel and choose how its story ends | `games.html#kl-stories` |
| Gerai Rush | Serve orders and build a streak in 60 seconds | `games.html#gerai-rush` |
| Pasar Malam Tycoon | Buy stock, set prices and upgrade a night-market stall | `games.html#pasar-malam-tycoon` |
| Neon Rush | Steer through traffic and beat your best score | `games.html#neon-rush` |
| Lepak Fishing | Collect 54 fish across six locations | `games.html#lepak-fishing` |
| RM10 to Millionaire | Turn RM 10 into RM 1 million through jobs and businesses | `games.html#rm10` |
| Kampung Life | Grow crops, help neighbours and host a kenduri | `games.html#kampung` |
| Last Train KL | Spot changes in a midnight carriage and uncover three endings | `games.html#train` |
| Mamak Empire | Match meals and drinks, then expand to three branches | `games.html#mamak` |

For a slower pace, enable **Assisted reel** in Lepak Fishing or choose **Relaxed** in Mamak Empire.

## Quick play

The 100 mini-games use 20 sets of rules, each with five variations. Search by title or genre, tap a heart to save a favourite, or choose **Surprise me**. The daily challenge changes with the local date.

Each title keeps its own stars, stage and checkpoint. Difficulty increases through stage 10, followed by repeatable rounds. **Pause** keeps your current round. **Retry stage** starts that stage over.

Direct links run from `games.html#play-1` through `games.html#play-100`.

## Tools and Lab

Browse Business, Malaysia, Documents, Design, Media, Social, Productivity and Lab. The Lab contains experimental tools with additional hardware or network requirements.

### Remove a photo background

1. Open `tools.html?tool=ai-background-remover`, choose an image and select **Open editor**.
2. Inspect the preview. If the automatic selection removed part of the subject, choose **Undo** and reduce the colour tolerance.
3. Use **Pick** to remove a connected background colour. Use **Erase** and **Restore** to refine the edges.
4. Choose **Export PNG**, then download the transparent image. Keep the original file.

The local editor processes images up to 1,800 pixels on the longest side. **AI portrait** downloads an optional model. If the model fails to load, the manual editor remains available.

## Saves, installation and offline use

- **Progress lives in the browser.** Use the same browser, profile and site address to continue. There is no account or cloud sync. Clearing site data can erase saves.
- **Choose your browser before starting.** Threads and other in-app browsers may isolate storage or restrict downloads. Open the site in Safari or Chrome first if you plan to return.
- **Install where supported.** On an HTTPS deployment, use the browser's home-screen or install option. Open the site online and reload once before testing offline play.
- **Offline coverage varies.** The service worker caches the included site files. External AI models, document libraries, optical character recognition and media conversion may still require internet access. Recording requires browser support and permission.

## Run locally

Extract the release and open a terminal in the folder containing `index.html`. The site uses HTML, CSS and JavaScript with no build step or database.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if Python is installed through the Windows launcher. Open [localhost:8000](http://localhost:8000/). Stop the server with Ctrl+C.

Opening an HTML file directly is useful for a quick preview. This release registers its offline service worker only over HTTPS.

## Publish on GitHub Pages

1. Extract the ZIP. Put the contents in the publishing folder with `index.html` at its root.
2. Keep the HTML files, icons, `studio.webmanifest` and `sw.js` together. Preserve filename spelling and case.
3. Commit the files. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the publishing branch and folder, then save.
4. Open the published URL. Start a game, save, reload and continue. Test a tool export and an offline reload before announcing the release.

For updates, close old tabs and reopen the site so the new offline cache can take over. Avoid clearing site data when troubleshooting a stale version because that also removes local saves.

## Maintaining the release

The arcade embeds its games inside `games.html`. When changing a standalone game such as `kl.html`, update its embedded copy too. Refresh the cache version in `sw.js` whenever cached files change.

`SHA256SUMS.txt` lists the release file hashes. On systems with GNU Coreutils, run `sha256sum -c SHA256SUMS.txt` from the extracted folder. Editing any listed file, including this README, changes its checksum.

The browser receives the game code and stores progress locally. Keep secrets out of the public files. Treat scores as personal records.

## Testing and feedback

Automated checks covered game routes, simulated playthroughs, save restoration, selected tool calculations and background-editor controls. Physical iOS and Android devices, the Threads browser and live AI downloads remain unverified.

When reporting a problem, include the game or tool name, device, browser, steps to reproduce and expected result. Use sample files without private information.

---

**Created by Enrique · Malaysia**  
© 2026 Enrique Studio. All rights reserved for original code and artwork.
