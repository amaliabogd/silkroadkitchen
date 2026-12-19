# Requirements - Browse the menu

Guests can browse a bundled mock menu without a booking. Items follow the `MenuItem` model in `specs/tech-stack.md`; all sample prices are in UZS and visibly marked as sample until confirmed by the restaurant. Generate original illustrative food images and bundle them locally. List items grouped by category with photo, name, and price. Selecting an item opens its details. No network image requests or additional libraries.

## Acceptance
- Typed menu data contains all required `MenuItem` fields.
- Menu is grouped by category; cards show photo, name, and UZS sample price.
- Details route shows item information.
- Menu works without a booking and assets load offline.
