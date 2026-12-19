# Plan - Booking time and availability

Implements Phase 6 on `phase-6-booking-time-and-availability`.

## Task groups
1. Add typed bundled mock table data with seating-area IDs, seat counts, and table numbers.
2. Build a booking form for date, time, and guest count, carrying the chosen area.
3. Check local saved active bookings for conflicts; assign a free suitable table.
4. When unavailable, find and suggest another available time in the selected area.
5. State that availability is local sample data and not shared with the restaurant.
6. Run `npx tsc --noEmit` and verify conflict and capacity logic.
