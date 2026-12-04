# UI notes

## Current direction

SkinAPI is a skin-discovery and price-comparison workspace, not a trading platform. The interface should make the artwork desirable and the data understandable without inventing activity, price history, trading capability, or social proof.

- **Equipment catalog / market desk**, not a SaaS landing page. Warm off-white paper, graphite chrome and a signal-orange accent; CS2 rarity and wear colors remain functional data.
- Archivo Black for the identity and page titles, IBM Plex Sans for controls and item names, IBM Plex Mono for prices and catalog metadata.
- A compact masthead opens into a wide specimen panel and an adjacent workbench. No oversized marketing slogan, glowing gradients, pill navigation, or decorative promo-card section.
- A custom sight-mark and `SKIN/API` wordmark are original SVG/type treatments, not another market's logo.
- Weapon shortcuts form a segmented catalog index. The market grid uses neutral image fields, rarity rules, a quiet weapon label, a prominent finish name, explicit exterior, and source-labeled prices.
- All listing grids reuse `skinCard()`. Market, Budget, Loadout, and the comparison dialog share tokens, inputs, cards, and actions.
- Responsive grids, visible keyboard focus, reduced motion, and honest empty/error states remain intact. Navigation focuses the new screen heading; the native dialog supports Esc and restores opener focus.

## Reference study — second redesign

Visual layouts were inspected in a real browser; repository styles and component structures were read as references only. No third-party code, logos, or artwork were copied. Skin artwork continues to come from the existing Steam image URLs.

| Reference | Observation | SkinAPI decision |
|---|---|---|
| [CSFloat market](https://csfloat.com/search) | Compact navigation, a filter column, dense item grids, item-specific information | Prioritize the catalog and reusable item hierarchy over a generic marketing hero. Do not invent floats, seeds, or trade expiry data that our API does not provide. |
| [Skinport market](https://skinport.com/market) | Strong price hierarchy and clear weapon/finish/exterior distinctions | Split weapon and finish typography, keep wear visible, and label every price source. |
| [CS.MONEY market](https://cs.money/market/buy/) | Bold art direction and skin artwork carry the identity | Use one authored collector specimen panel and orange/graphite contrast, without copying promotional banners or trading controls. |
| [pablo-banker/cs2-skins-platform](https://github.com/pablo-banker/cs2-skins-platform) | Separate catalog, filters, card components, and loadout tools | Keep shared cards and a compact workbench; do not migrate to its Svelte stack. |
| [Skollheim/SkinCapital](https://github.com/Skollheim/SkinCapital) | Source-aware pricing and restrained use of functional data color | Preserve source attribution and data colors; reject another glow-heavy dark treatment for our identity. |
| [spxmiguel/cs2-skin-radar](https://github.com/spxmiguel/cs2-skin-radar) | Vanilla frontend with direct market references and compact price filtering | Retain our dependency-free frontend and existing filters rather than add a component framework. |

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

The earlier SkinAPI Corp brutalist/satirical direction was intentionally replaced at Jacob's request. The first redesign's dark/mint treatment was also rejected as generic; the equipment-catalog direction supersedes it. The fake checkout, counters, popups, moving ticker, and their unused scripts/styles/tests were removed. The C++ API and vanilla frontend stack remain unchanged.
