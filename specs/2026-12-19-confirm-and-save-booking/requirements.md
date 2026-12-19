# Requirements - Confirm and save booking

After a suitable table is assigned, confirmation saves a `Booking` and optional `PreOrder` locally with AsyncStorage. Record the selected date/time, guest count, customer, area, assigned table, area cost, confirmed status, and unique confirmation number. Store area cost at confirmation so later price changes do not alter a saved booking. Show the confirmation number only after successful persistence. Explain the booking is saved on this device and is not sent to staff.

## Acceptance
- Confirmed record contains required booking fields and assigned table.
- Optional pre-order is linked and contains item quantities and total.
- Confirmation number is displayed after successful save.
- Storage error does not display success.
- Local-only booking scope is clear.
