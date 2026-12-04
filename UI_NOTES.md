# UI notes

## Current direction

SkinAPI is a skin-discovery and price-comparison workspace, not a trading platform. The interface should make the artwork desirable and the data understandable without inventing activity, price history, trading capability, or social proof.

- Near-black surfaces, mint actions, warm secondary accents. CS2 rarity and wear retain their functional colors.
- Barlow Condensed for the Discover headline; DM Sans for interface text; JetBrains Mono for prices and numeric data.
- A premium skin leads Discover, followed by direct weapon searches, liquidity-ranked picks, useful tool links, and premium picks from $100.
- All listing grids reuse `skinCard()`. The spotlight is the only large editorial product treatment.
- Market, Budget, Loadout, and the comparison dialog share tokens, inputs, cards, and primary actions.
- Layouts use a capped container, responsive grids, visible keyboard focus, touch-sized primary actions, and reduced-motion fallbacks.
- Navigation moves focus to the new screen heading. The native `<dialog>` supports Esc and restores focus to its opener.

## Data honesty

- Hosted static pages fall back to a clearly labeled preview. Sample quotes are not current prices.
- Live discovery uses SkinsTrack's cached snapshot. These cards say **SkinsTrack price** and show liquidity, not a fabricated Steam quote or zero Steam listings.
- Steam search results and optimizer results retain their Steam source. Comparisons appear only when both sources are available.
- Steam wallet prices and external-market prices differ; fees and availability must be checked with the provider.
- Demo search respects price filters and does not substitute unrelated weapons. Demo loadout options respect each displayed slot limit; unavailable slots show an empty state.
- API base defaults to `http://127.0.0.1:8080`; `?api=<url>` overrides it and is remembered in localStorage.

## Verification

- `node --test "tests/frontend/*.test.mjs"`
- Browser flow check: `scripts/check-ui.js`, run through Playwright CLI as documented in README.
- Visual checks and README screenshots use sample data, not provider quota.

## Superseded direction

The earlier SkinAPI Corp brutalist/satirical direction was intentionally replaced at Jacob's request. The fake checkout, counters, popups, moving ticker, and their unused scripts/styles/tests were removed. The C++ API and vanilla frontend stack remain unchanged.
