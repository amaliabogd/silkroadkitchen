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
- [x] Show Silk Road Kitchen, its photo and opening hours
- [x] Add a "View menu" action that opens Menu
- [x] Add a "Book a table" action that opens Tables
- [x] Add a "My bookings" action that opens My Bookings
- [x] Use large buttons and readable text

## Phase 3 - Restaurant contacts
- [x] Show tappable phone, Telegram and Instagram links on Contacts
- [x] Do not show a street address
- [x] Keep the actual contact destinations in app configuration

## Phase 4 - Browse the menu
- [x] Add mock menu data following the `MenuItem` type
- [x] Group menu items by category and show photo, name and price in UZS
- [x] Add a dish details screen
- [x] Let guests browse the menu without starting a booking

## Phase 5 - Choose a seating area
- [x] Show veranda, first floor, second floor and basement
- [x] Show the reservation cost for each area in UZS
- [x] Keep area costs informational; do not collect payment
- [x] Continue to the booking form with the chosen area

## Phase 6 - Choose a booking time and find a table
- [x] Let the guest choose a date, time and number of guests
- [x] Check mock tables in the chosen area against bookings saved on this
      device
- [x] Automatically choose a free table that has enough seats
- [x] If no table is available, suggest another available time
- [x] Keep this availability check local; do not claim it is shared with the
      restaurant or other devices

## Phase 7 - Add an optional pre-order
- [x] After a table is available, let the guest continue without a pre-order
      or add dishes to the booking
- [x] Show each dish, quantity and order total
- [x] Let the guest edit selected dishes and quantities
- [x] Require main dishes to be pre-ordered at least two hours before the
      booking time
- [x] Do not send pre-orders to the kitchen in this version

## Phase 8 - Confirm and save the booking
- [x] On confirmation, save the booking and any pre-order on the device
- [x] Save the assigned table, area and area cost with the booking
- [x] Automatically mark the booking confirmed after a free table is found
- [x] Show a confirmation number

## Phase 9 - My Bookings
- [x] List confirmed bookings with date, time, area, table, area cost and guest
      count
- [x] Show any pre-order with its dishes, quantities and total
- [x] Let the guest edit booking date, time, guest count, seating area, table
      and pre-order items
- [x] Let the guest cancel a booking and remove it from the confirmed list
- [x] Keep cancelled status in the saved booking record and release the table

Later versions may send bookings to the restaurant, deliver pre-orders to the
kitchen, provide shared live availability, accept payments, issue refunds or
collect cancellation fees. Reviews and loyalty points are also out of scope.
