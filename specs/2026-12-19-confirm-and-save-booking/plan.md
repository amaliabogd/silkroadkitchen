# Plan - Confirm and save booking

Implements Phase 8 on `phase-8-confirm-and-save-booking`.

## Task groups
1. Save confirmed bookings and optional pre-orders in AsyncStorage.
2. Store customer, date/time, guest count, area, assigned table, area cost, status, confirmation number, and optional pre-order reference.
3. Make confirmation idempotent for a single user action and show a confirmation screen/number.
4. Handle storage failures without showing false confirmation; explain local-only status.
5. Run `npx tsc --noEmit` and review persisted record structure.
