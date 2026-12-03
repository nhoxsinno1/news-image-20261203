# The World in One Day — Thursday, 3 December 2026

A newspaper front page summing up the world's news of Thursday 3 December
2026 in a single 1024×1024 image, built for make.fun's
"Sum up 3 December's world news in one image" bounty.

## The image

`entry.png` is a front page with a masthead naming the day in large type —
**THURSDAY, 3 DECEMBER 2026** — and six panels, each pairing a flat editorial
illustration with a headline and a one-line description:

1. **Washington** — House votes to release more Epstein files
2. **Kyiv** — Russia strikes Kyiv; four killed
3. **Mauritania** — Migrant boat capsizes; 224+ dead
4. **NATO** — Rubio: Ukraine war could spread
5. **Damascus** — Trump lets Syria take U.S. aid
6. **Beijing** — Kim ends first state visit to Beijing

The illustrations are original flat-style artwork of generic scenes (the
U.S. Capitol, Kyiv's skyline, a boat at sea, NATO headquarters, Damascus old
city, Beijing rooftops). All text is rendered with real fonts, so it stays
sharp and legible at 300 px across.

## The program

`main.ts` (Node 22, standard library only, no network) copies `entry.png`
to the output directory. It is deterministic: every run writes the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
