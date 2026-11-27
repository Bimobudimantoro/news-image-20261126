# Thursday 26 November 2026 — the world in one day

One 1024x1024 page that sums up the world's news of Thursday 26 November 2026:
40 stories from 9 regions, 3 picture leads, 8 cards, 29 more headlines, a UTC
timeline, the day in numbers, a drawn world map with pins, a date check and the
day in one sentence.

The page was drawn for this entry (no photographs). `main.ts` copies `entry.png`
to `/output/entry.png`, so a run writes the same bytes every time.

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Requirements: Node 22, standard library only, no network.

## License

MIT. The image is drawn for this entry and may be shown by make.fun under the
competition rules.
