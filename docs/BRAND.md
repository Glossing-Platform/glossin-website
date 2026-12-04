# GLOSSIN brand: Open Hands

Draft for Eniola's approval (2026-12-03). The full guide, with ramps, contrast checks and code, is the
"GLOSSIN Open Hands" page: https://claude.ai/artifact/Ptxh2i98gsxZ544sSS3uNc (private until shared).

**The rule that matters most:** blue is for reading and the main action; violet always means signing.

| Color | Hex (light) | Hex (dark) | Use |
| --- | --- | --- | --- |
| Reading Blue | `#2b44c9` | `#8fa2ff` | The main button, links, current tab |
| Signing Violet | `#5b3fd9` | `#b4a3ff` | Signer frames, the Ask-in-ASL bubble, "Signed in ASL" badges |
| Marigold | `#f2b33d` | `#ffc95c` | Stars, celebration, kids' Start (ink text on it) |
| Leaf | `#1e7a55` (text `#186a4b`) | `#7fd6ad` | Approved, verified, done |
| Coral | `#f0605d` (text `#b3261e`) | `#ff8a80` | Needs you, errors (grown-up screens only) |
| Night Ink | `#17203d` | `#eef1fb` | Text; dark bands use `#17225c` |
| Page / card / line | `#f4f6fb` / `#ffffff` / `#d9deee` | `#0f1428` / `#19203a` / `#2f3a62` | Surfaces |

**Type:** Fraunces 700 for headlines, Onest for text, Fredoka on kids' screens, JetBrains Mono for
glossing scripts and timecodes (all SIL OFL).

**Rules:** one blue button per screen; text on marigold is always ink; never cover a signer's face or
hands; never use red for a child's reading; every meaning carried by color also has words or an icon.

**Words:** say Deaf, hard of hearing, hearing; "signed in ASL by a Deaf storyteller"; "learning ASL is
optional and highly encouraged". Don't say hearing impaired, deaf-mute, or that AI grades a child.

On this site, `src/styles/site.css` holds the design's tokens set to these values, and
`src/styles/glossin.css` adds the signing tokens (`--signing`, `--signer-frame`).
