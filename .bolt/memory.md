# Project memory

## Product intent & audience

- Marketing site for a conservatory/roof upgrade company (replacement solid roofs, glazing, electrics, building control sign-off).
- Primary conversion path is a "Book My Call" button linking to `#calendar` on each pricing card.
- Pricing is presented as transparent guide prices per item (e.g. Roof £650–£850/m², Spotlights £100 each, Keylite/Velux windows £600–£800, Glass Panels £850–£1,000, Building Control £800 fixed) rather than per-conservatory-size packages.

## Brand personality & voice

- Straightforward, reassuring, trades-business tone: benefits-led short card descriptions (e.g. "warm all year round", "signed-off and certified as compliant").
- Avoids hype/social-proof claims — customer-percentage lines were deliberately removed from pricing cards.

## Visual design & UX direction

- Pricing section: card-based layout, consistent card component (title, price line, description, "Book My Call" CTA).
- Responsive grid: 3 columns on desktop, 1 column on mobile for pricing cards.
- Sticky/anchor CTA pattern: buttons link to a calendar section (`#calendar`).
- Pricing cards use plain CSS (not Tailwind); Tailwind-style utility requests are translated into the stylesheet.
- Card internals: full-height flex column in an equal-height grid, button pinned to bottom via `mt-auto`, guaranteed 24px gap under the price line so CTAs align across each row.

## Decisions, constraints & rationale

- `/price-guide` section heading renamed to "Guide Prices" (replacing "Guide Prices by Conservatory Size").
- Old 4 size-based pricing cards fully replaced by 5 item-based cards; card design and CTA intentionally unchanged to preserve consistency.
- "X% of customers" social-proof line removed from pricing cards — prices should stand on their own.
- Scope discipline: user requests are applied literally with "change nothing else" honoured (minor page-script checks only to keep removed elements from breaking behaviour).
- Button-spacing fix applied via CSS on the price line (24px margin) rather than restructuring the card, since flex column / bottom-pinned button already existed.

## Open questions & assumptions

- Calendar section (`#calendar`) implementation details/booking flow not yet examined in depth.
- Assumed card prices are guide ranges; final quotes presumably given on calls.
- Whether other pages/sections reuse the old size-based pricing copy is unknown; only `/price-guide` was changed.