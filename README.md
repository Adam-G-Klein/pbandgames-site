# PB&Games

Three responsive studio sites for SoulGraft. The selected homepage is **Surge**.

| Local page | Design | Why choose it |
| --- | --- | --- |
| [Veil](veil.html) | Illustrated cover | The in-game wordmark and key art frame the trailer button. The first scroll shows combat and spell crafting. |
| [Folio](folio.html) | Studio feature | A paper-colored layout pairs a concise explanation with the trailer. Platforms, genre and release timing follow in one row. |
| [Surge](surge.html) | Gameplay showcase | A wide combat shot and a peach play button lead into a strip of gameplay images. The type and colors come from SoulGraft. |

## Build and preview

From the repository root, use Node.js 22 or newer with the standard zip and unzip utilities. The build uses only Node built-ins. Run these commands locally.

```sh
node build.mjs
node verify.mjs
python3 -m http.server 4318 --bind 127.0.0.1
```

Open [Veil](http://127.0.0.1:4318/veil.html), [Folio](http://127.0.0.1:4318/folio.html) or [Surge](http://127.0.0.1:4318/surge.html). The HTML and press archive are generated files. Rebuild after changing source files.

## Choose a homepage

Set [homepage.txt](homepage.txt) to one word, either `veil`, `folio` or `surge`. Build again and check [the selected page](http://127.0.0.1:4318/). GitHub Pages uses the [deployment workflow](.github/workflows/pages.yml). A push to main or a manual workflow run builds and verifies all three designs and deploys the selected index, stylesheet, script and shared assets. The alternate HTML files stay out of the Pages site.

The intended public URL is [adam-g-klein.github.io/pbandgames-site/](https://adam-g-klein.github.io/pbandgames-site/). Update the social image base URL in build.mjs if the domain changes.

## Maintenance

- Edit the shared team, gameplay and contact copy in [build.mjs](build.mjs). Keep [the press fact sheet](assets/press/SoulGraft-facts.txt) in sync. The Discord control copies the username without the display prefix. It provides manual instructions when the clipboard is unavailable.
- Review the demo, 2027 release window, game description and Windows/macOS support against [SoulGraft on Steam](https://store.steampowered.com/app/5104590/SoulGraft/) at release milestones. The hero uses the Steam tagline. The gallery mixes two Steam screenshots and four trailer stills.
- The supplied demo launch trailer is a fast-start MP4 with original H.264 video and AAC audio. Playback requires a click. Update the duration labels and English visual descriptions when replacing it. The final frame of this cut gives the original October 6, 2026 demo date.
- The build bundles files beginning with SoulGraft- in assets/press into the press ZIP. The video is a separate download. All assets and fonts are served locally. No analytics or third-party player is required.
- After changing layouts, check the first screen on a phone and laptop. Play and seek the trailer, close it with Escape, step through screenshots, download both press files and check the Discord and email actions.

## Design references

- [Animal Well](https://www.animalwell.net/) puts trailer, press kit and direct contacts close together, with a short team section below the game.
- [Hollow Knight: Silksong](https://hollowknightsilksong.com/) pairs brief features with distinctive illustrations and a screenshot gallery.
- [Cuphead](https://www.cupheadgame.com/) carries the game's visual identity through the site and keeps gameplay and purchase links easy to reach.

## Credits

Game art, logo, screenshots and trailer come from SoulGraft by PB&Games. The studio eye symbol was created for this site. Steam and Discord marks come from [Simple Icons](https://simpleicons.org/) and belong to their respective owners. Surge uses the game’s Cinzel Decorative Bold with kerning off for display text and Marcellus for reading. Indigo Night, Deep Violet, cream and peach come from the game’s palette files. The secondary text uses the Air element’s lavender. DM Sans and Newsreader for the alternate designs were packaged by [Fontsource](https://fontsource.org/). Font licenses accompany the files under assets/fonts.
