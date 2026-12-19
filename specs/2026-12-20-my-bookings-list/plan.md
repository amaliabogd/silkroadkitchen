# Plan - My bookings list

Implements Phase 9 on `phase-9-my-bookings-list`.

## Task groups
1. Read bookings and pre-orders saved on the device.
2. List confirmed bookings with date, time, area, table, area cost, guest count, and confirmation number.
3. Show each booking's saved pre-order dishes, quantities, and total when one exists.
4. Let a guest edit the booking date, time, guest count, seating area, table, and pre-order.
5. Check table availability and booking rules before saving edited details; keep the booking unchanged when validation fails.
6. Let a guest cancel a confirmed booking by changing its status to `cancelled`, preserving its record and hiding it from the confirmed list.
7. Show a clear empty state when there are no confirmed bookings.
8. Run `npx tsc --noEmit` and verify the list reads and updates the same local keys used by booking confirmation.
