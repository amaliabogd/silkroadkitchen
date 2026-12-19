# Requirements - Browse the menu

Guests can browse a bundled menu of 15 dishes without a booking. Items follow the `MenuItem` model in `specs/tech-stack.md`; prices are in UZS and shown without sample labels. Bundle all photos locally, using a distinct image for each dish. List items grouped by category with photo, name, and price. Selecting an item opens its details. No network image requests or additional libraries.

## Acceptance
- Typed menu data contains 15 entries with all required `MenuItem` fields and 15 distinct bundled images.
- Menu is grouped by category; cards show photo, name, and UZS price.
- Details route shows item information.
- Menu works without a booking and assets load offline.
