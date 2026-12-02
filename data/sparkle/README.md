# shree-sparkle-engine catalogue (vendored)

Sources copied from [shree-sparkle-engine](https://github.com/cws1053/shree-sparkle-engine):

- `catalog.json` — all 108 product rows (copy, carats, legacy prices)
- `category-info.ts` — Navratna category intros

Refresh from GitHub and rebuild site data + images:

```bash
npm run sync:sparkle
```

That updates `src/lib/imported-catalog.json`, copies photos into `public/catalog/`, and leaves Navratna close-up **videos** in `src/lib/gem-photos.ts` unchanged.