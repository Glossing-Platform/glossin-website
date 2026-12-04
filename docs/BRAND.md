# GLOSSIN brand: Highlife

Draft for approval (2026-12-03). Founder's direction: no blue and no night ink; Nigerian,
Afrobeats, Caribbean, soca and dancehall; serious, but fun. The full guide, with ramps, contrast checks
and code, is the "GLOSSIN Highlife" page: https://claude.ai/artifact/Ptxh2i98gsxZ544sSS3uNc (private
until shared). It replaces the Open Hands palette from earlier the same day.

**The rule that matters most:** green moves you forward; hibiscus always means signing.

| Color | Hex (light) | Hex (dark) | Use |
| --- | --- | --- | --- |
| Palm Green | `#00703c` | `#5cd68d` | The main button, links, current tab, done |
| Hibiscus | `#c2185b` | `#ff7ab0` | Signer frames, the Ask-in-ASL bubble, "Signed in ASL" badges, focus rings |
| Gold | `#ffc72c` | `#ffd45c` | Stars, celebration, kids' Start (cocoa text on it) |
| Sunset Orange | `#f26b1d` (text `#a8430b`) | `#ff9a55` | Energy: tiles, accents, the rhythm stripe (cocoa text on it, never white) |
| Cocoa | `#241612` | `#fff3e6` | Text; dark bands use Palm 800 `#0b3d26` |
| Chili | `#b3261e` | `#ff8a80` | Errors, grown-up screens only |
| Page / card / line | `#fff8f0` / `#ffffff` / `#ead9c6` | `#1a0f0b` / `#26170f` / `#4a3123` | Surfaces |

**The rhythm stripe:** a slanted stripe of green, gold, hibiscus and orange along the top of every page
and under big moments. It's the one fun flourish, and it never sits behind text, a signer or a child's work.

**Type:** Fraunces 700 for headlines, Onest for text, Fredoka on kids' screens, JetBrains Mono for
glossing scripts and timecodes (all SIL OFL).

**Rules:** one green button per screen; cocoa text on gold and orange; never cover a signer's face or
hands; never red for a child's reading; prices, consent, safety and progress sit on calm surfaces; no
blue or navy anywhere (any blue left from an old design is a bug).

**Words:** say Deaf, hard of hearing, hearing; "signed in ASL by a Deaf storyteller"; "learning ASL is
optional and highly encouraged". Don't say hearing impaired, deaf-mute, or that AI grades a child.
The website speaks as GLOSSIN ("we", "our team", "a GLOSSIN teacher or tutor") and doesn't name individuals.

On this site, `src/styles/site.css` holds the design's tokens set to these values, and
`src/styles/glossin.css` adds the signing tokens (`--signing`, `--signer-frame`) and the stripe.
