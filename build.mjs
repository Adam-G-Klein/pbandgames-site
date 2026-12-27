import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const steam = 'https://store.steampowered.com/app/5104590/SoulGraft/'
const movie = 'assets/video/soulgraft.mp4'
const contact = 'patrickbeninga@gmail.com'
const discord = '@Oatscone'
const site = 'https://adam-g-klein.github.io/pbandgames-site/'
const images = [
  ['barrage', 'Golden spell circles close in on a swarm of daemons'],
  ['runes', 'A Nova spell and its modifiers connected by mana veins'],
  ['ice', 'A blue spiral cuts through a wall of crystals'],
  ['swarm', 'A beam of light triggers overlapping explosions'],
  ['soul', 'The heart and its network of spell circles in the spell editor'],
  ['storm', 'An electric storm of gold and white circles fills the arena'],
]
const paths = {
  play: '<path fill="currentColor" stroke="none" d="M6 3.5Q6 2 7.5 2.8L22 11.2Q23.3 12 22 12.8L7.5 21.2Q6 22 6 20.5Z"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6"/>',
  copy: '<rect width="13" height="14" x="8" y="8" rx="2"/><path d="M16 5V2H2v14h3"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 0C10 10 10 10 0 12c10 2 10 2 12 12 2-10 2-10 12-12C14 10 14 10 12 0"/>',
}
function icon(name) {
  if (paths[name])
    return `<svg class="i ${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${paths[name]}</svg>`
  return readFileSync(`assets/icons/${name}.svg`, 'utf8')
    .replace('<svg ', `<svg class="i ${name}" aria-hidden="true" `)
    .replaceAll('#ffcaa2', 'currentColor')
}

const brand = `<a class="brand" href="#top">${icon('mark')}<span>PB&amp;Games</span></a>`
const header = `<header><div class="wrap bar">
  ${brand}
  <nav id="nav" aria-label="Main"><a href="#game">The Game</a><a href="#screenshots">Screenshots</a><a href="#studio">Studio</a><a href="#press">Press Kit</a></nav>
  <a class="contact-link" href="#contact">${icon('discord')} Contact</a>
  <button class="toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav">${icon('menu')}${icon('close')}</button>
</div></header>`
const buttons = `<div class="actions">
  <a class="btn primary" href="${steam}">${icon('steam')} Wishlist on Steam</a>
  <a class="btn secondary" href="${steam}#game_area_purchase">Play demo ${icon('external')}</a>
</div>`
const logo =
  '<img class="wordmark" src="assets/images/wordmark.webp" width="960" height="625" alt="SoulGraft">'
const artwork =
  '<img class="art" fetchpriority="high" src="assets/images/hero.webp" srcset="assets/images/hero-small.webp 1280w, assets/images/hero.webp 2640w" sizes="(max-width:680px) 175vw, 100vw" alt="">'
const pitch = 'The spell-crafting bullet heaven where you earn your god-tier endgame.'
const play = `<span class="play-button"><span class="disc">${icon('play')}</span><span class="watch">Watch trailer <span>0:37</span></span></span>`
const trigger = `class="trailer" href="${movie}" aria-haspopup="dialog"`
const heroes = {
  veil: `<section class="hero">${artwork}
    <div class="wrap stage">
      <div class="intro"><h1>${logo}</h1><p>${pitch}</p>${buttons}</div>
      <a ${trigger}>${play}</a>
    </div>
    <div class="divider" aria-hidden="true"><span></span>${icon('star')}<span></span></div>
  </section>`,
  folio: `<section class="hero wrap">
    <div class="intro">
      <div class="eyebrow">${icon('star')} A game by PB&amp;Games</div>
      <h1>SoulGraft</h1>
      <p>Start with a single spell. Graft runes to your soul and build a chain of magic that can stop an army of daemons.</p>
      ${buttons}
    </div>
    <figure><a ${trigger}>${artwork}${play}</a>
      <figcaption><span>Gameplay trailer</span><span>00:37</span></figcaption>
    </figure>
  </section>
  <div class="facts"><div class="wrap"><span>Spell-crafting bullet heaven</span><span>Single-player</span><span>Windows &amp; macOS</span><span>Coming 2027</span></div></div>`,
  surge: `<section class="hero wrap">
    <div class="title-row"><h1>SoulGraft</h1><p>${pitch}</p>${buttons}</div>
    <a ${trigger}><img class="art" src="assets/press/SoulGraft-barrage.jpg" fetchpriority="high" alt="">
      ${play}<span class="film-label">Official gameplay trailer</span><span class="duration">00:37</span>
    </a>
  </section>`,
}

const arrows = `<button data-step="-1" aria-label="Previous screenshot">${icon('arrow')}</button>
  <button data-step="1" aria-label="Next screenshot">${icon('arrow')}</button>`
function gallery(theme) {
  const shots = theme === 'surge' ? [...images.slice(1), images[0]] : images
  return `<section id="screenshots" class="wrap gallery">
  <div class="section-top">${icon('star')}<h2>Screenshots</h2><span class="rule"></span>${arrows}</div>
  <div class="shots">${shots
    .map(
      ([name, alt]) => `
    <a href="assets/press/SoulGraft-${name}.jpg" aria-haspopup="dialog">
      <img src="assets/images/${name}.webp" alt="${alt}" width="840" height="473" loading="lazy">
    </a>`,
    )
    .join('')}
  </div>
</section>`
}

const game = `<section id="game" class="game">
  <div class="wrap">
    <div class="eyebrow">${icon('star')} Inside SoulGraft ${icon('star')}</div>
    <h2>One spell. Fifteen minutes.</h2>
    <p>Graft runic circles to your soul, then unleash your creations on the daemonic hordes.</p>
    <div class="mechanics">
      <article><img loading="lazy" src="assets/images/element_fire.png" alt=""><h3>Feed the fire</h3>
      <p>Start with a single spell. Route mana from your heart through elemental runes to make it burn hotter or cast faster.</p></article>
      <article><img loading="lazy" src="assets/images/element_air.png" alt=""><h3>Chain your spells</h3>
      <p>Make a bolt seek out a target, arc to the next, then freeze the pack. Combine 20 spells and 40 modifiers into over 10<sup>30</sup> possible chains.</p></article>
      <article><img loading="lazy" src="assets/images/element_water.png" alt=""><h3>Rewire mid-fight</h3>
      <p>When the horde closes in, pause the fight. Reroute a vein, swap a rune and see what your new creation can do.</p></article>
    </div>
    <a class="btn primary" href="${steam}#game_area_purchase">${icon('steam')} Play the free demo</a>
    <small>Windows &amp; macOS &nbsp; · &nbsp; Planned release in 2027</small>
  </div>
</section>`
const studio = `<section id="studio" class="wrap studio split">
  <div><div class="eyebrow">The studio</div><h2>PB&amp;Games</h2>
    <p>We’re the independent studio behind SoulGraft. We wanted to know what would happen if you could pause a bullet heaven and redesign every spell while the horde waits.</p>
  </div>
  <div class="people">
    <article><h3>Patrick</h3><strong>Founder &amp; Engineer</strong><p>Senior engineer at Grammarly</p></article>
    <article><h3>Adam Klein</h3><strong>Executive Producer</strong><p>Former gameplay engineer at Reality Labs</p></article>
  </div>
</section>`
const press = `<section id="press" class="wrap press split">
  <div><div class="eyebrow">For press &amp; creators</div><h2>SoulGraft press kit</h2>
    <p>Download the logo, key art, six gameplay images and a fact sheet. The 1080p trailer is available separately.</p>
    <div class="actions"><a class="btn primary" download href="assets/SoulGraft-press-kit.zip">${icon('download')} Press kit <small>ZIP</small></a>
    <a class="btn secondary" download href="${movie}">${icon('download')} Trailer <small>MP4</small></a></div>
  </div>
  <img loading="lazy" src="assets/images/social.jpg" alt="SoulGraft key artwork">
</section>`
const footer = `<section class="contact" id="contact">
  <div class="wrap"><div class="eyebrow">${icon('star')} Contact ${icon('star')}</div>
    <h2>Get in touch</h2>
    <p>For coverage, partnerships or questions, message <b>${discord}</b> on Discord.</p>
    <button class="btn primary" data-handle="${discord}" aria-label="Copy Discord username ${discord}">${icon('discord')} ${discord} ${icon('copy')}</button>
    <div class="response" role="status">Copy Discord username</div>
    <a class="email" href="mailto:${contact}">${contact} ${icon('external')}</a>
  </div>
</section>
<footer class="wrap">${brand}<small>© PB&amp;Games</small><a href="#top">Back to top ${icon('arrow')}</a></footer>
<dialog id="player" aria-label="SoulGraft trailer">
  <button class="dismiss" aria-label="Close trailer">${icon('close')}</button>
  <video preload="none" controls playsinline src="${movie}">
    <track kind="subtitles" srclang="en" label="English (visual descriptions)" src="assets/video/trailer.vtt">
  </video>
  <a href="${movie}" download>Download trailer (MP4)</a>
</dialog>
<dialog id="viewer" aria-label="SoulGraft screenshots">
  <button class="dismiss" aria-label="Close screenshot">${icon('close')}</button>
  <img alt="">
  <div class="viewer-bar"><span aria-live="polite"></span>${arrows}</div>
</dialog>`

function page(theme) {
  const title = 'SoulGraft — PB&amp;Games'
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${pitch} Watch the trailer, try the free Steam demo and meet PB&amp;Games.">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${pitch}">
<meta property="og:type" content="website">
<meta property="og:image" content="${site}assets/images/social.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/icons/mark.svg">
<link rel="stylesheet" href="site.css">
<script src="site.js" defer></script>
</head>
<body id="top" class="${theme}">
<a class="skip" href="#game">Skip to game details</a>
${header}
<main>
${heroes[theme]}
${theme === 'folio' ? game + gallery(theme) + press + studio : gallery(theme) + game + studio + press}
</main>
${footer}
</body>
</html>`
}

const selected = readFileSync('homepage.txt', 'utf8').trim()
if (!Object.hasOwn(heroes, selected)) throw Error('Select veil, folio or surge in homepage.txt')
for (const theme of Object.keys(heroes)) writeFileSync(theme + '.html', page(theme))
writeFileSync('index.html', page(selected))
execFileSync(
  'zip',
  [
    '-q',
    '-X',
    '-FS',
    '-j',
    '../SoulGraft-press-kit.zip',
    ...readdirSync('assets/press').filter((name) => name.startsWith('SoulGraft-')),
  ],
  { cwd: 'assets/press' },
)
