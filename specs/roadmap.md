# Roadmap

Build one small phase at a time. Each phase is a reviewable slice of the
guest flow shown in `docs/wireframes/` and `docs/uml/sequence-diagram.jpg`.
The class model is described in `docs/uml/class-diagram.jpg` and
`specs/tech-stack.md`.

## Phase 1 - App shell and guest profile
- [x] Remove the Expo template example code (`npm run reset-project`)
- [x] Create the Expo Router app shell and the Home, Menu and Contacts routes
- [x] Let a guest enter their name and phone number
- [x] Save the profile on the device; do not ask for a password or create an
      online account

## Phase 2 - Home screen and navigation
- [ ] Show Silk Road Kitchen, its photo and opening hours
- [ ] Add a "View menu" action that opens Menu
- [ ] Add a "Book a table" action that opens Tables
- [ ] Add a "My bookings" action that opens My Bookings
- [ ] Use large buttons and readable text

## Phase 3 - Restaurant contacts
- [ ] Show tappable phone, Telegram and Instagram links on Contacts
- [ ] Do not show a street address
- [ ] Keep the actual contact destinations in app configuration

## Phase 4 - Browse the menu
- [ ] Add mock menu data following the `MenuItem` type
- [ ] Group menu items by category and show photo, name and price in UZS
- [ ] Add a dish details screen
- [ ] Let guests browse the menu without starting a booking

## Phase 5 - Choose a seating area
- [ ] Show veranda, first floor, second floor and basement
- [ ] Show the reservation cost for each area in UZS
- [ ] Keep area costs informational; do not collect payment
- [ ] Continue to the booking form with the chosen area

## Phase 6 - Choose a booking time and find a table
- [ ] Let the guest choose a date, time and number of guests
- [ ] Check mock tables in the chosen area against bookings saved on this
      device
- [ ] Automatically choose a free table that has enough seats
- [ ] If no table is available, suggest another available time
- [ ] Keep this availability check local; do not claim it is shared with the
      restaurant or other devices

## Phase 7 - Add an optional pre-order
- [ ] After a table is available, let the guest continue without a pre-order
      or add dishes to the booking
- [ ] Show each dish, quantity and order total
- [ ] Let the guest edit selected dishes and quantities
- [ ] Require main dishes to be pre-ordered at least two hours before the
      booking time
- [ ] Do not send pre-orders to the kitchen in this version

## Phase 8 - Confirm and save the booking
- [ ] On confirmation, save the booking and any pre-order on the device
- [ ] Save the assigned table, area and area cost with the booking
- [ ] Automatically mark the booking confirmed after a free table is found
- [ ] Show a confirmation number

## Phase 9 - My Bookings
- [ ] List saved bookings with date, time, area, table, area cost and guest
      count
- [ ] Show any pre-order with its dishes, quantities and total
- [ ] Let the guest edit booking details and pre-order items
- [ ] Let the guest cancel a booking and remove it from the active list
- [ ] Keep cancelled status in the saved booking record

Later versions may send bookings to the restaurant, deliver pre-orders to the
kitchen, provide shared live availability, accept payments, issue refunds or
collect cancellation fees. Reviews and loyalty points are also out of scope.
