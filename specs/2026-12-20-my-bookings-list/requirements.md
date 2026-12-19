# Requirements - My bookings list

My Bookings displays confirmed bookings saved in AsyncStorage on this device. Each entry shows its date, time, area, assigned table, area cost in UZS, guest count, and confirmation number. If a booking has a pre-order, show its dishes, quantities, and total. If none exist, show an empty state.

A guest can edit the booking date, time, guest count, seating area, assigned table, and pre-order. Before saving, validate the date and time, seating-area and table match, table capacity, conflicts with other non-cancelled bookings, and the existing pre-order timing and item rules. Save valid changes to the same local booking and pre-order records. If validation or storage fails, explain the problem and keep the prior saved booking intact.

A guest can cancel a confirmed booking. Cancellation changes its status to `cancelled` and preserves the record on the device. Cancelled bookings do not appear in the confirmed list and no longer block availability. Ask the guest to confirm before cancelling. Do not add a server or dependencies.

## Acceptance
- Only confirmed bookings appear; requested and cancelled bookings do not.
- Each booking shows date, time, area, table, area cost, guest count, and confirmation number.
- Linked pre-orders show items, quantities, and total.
- Guests can edit date, time, guest count, seating area, table, and pre-order.
- Invalid edits are rejected without changing the saved booking.
- Guests confirm cancellation; the saved record changes to cancelled and stops blocking availability.
- Empty or unavailable storage states are explained clearly.
