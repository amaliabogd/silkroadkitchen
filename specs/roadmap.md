# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own. Follow the wireframes for screen layout and navigation.

## Phase 1 - Home and guest profile
- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Add Home, Menu and Contacts navigation, following the wireframes
- [ ] Let a guest enter their name and phone number when opening the app
- [ ] Save the guest profile on the device; do not use a password or online
      account
- [ ] Home screen with the restaurant name, photo, opening hours, and
      "Book a table", "View menu" and "My bookings" actions
- [ ] Make "View menu" open Menu and "Book a table" open Tables
- [ ] Show the restaurant's phone number, Telegram and Instagram on Contacts

## Phase 2 - Menu and order selection
- [ ] Add mock menu data following the `MenuItem` class
- [ ] Show menu items grouped by category, with photo, name and price in UZS
- [ ] Add a dish details screen
- [ ] Let the guest add items and quantities and see the order total
- [ ] Let the guest edit the selected items
- [ ] Provide actions to save the pre-order on the device and book a table

## Phase 3 - Book a table
- [ ] Show the seating areas from the wireframes: veranda, first floor,
      second floor and basement
- [ ] Show the cost for each seating area; do not collect payment
- [ ] Choose a booking date with a calendar
- [ ] Choose a booking time from a list of options
- [ ] Enter the number of guests
- [ ] Check availability using the local mock seating data and device bookings
- [ ] If no table is available, suggest another time
- [ ] Confirm the reservation and show a confirmation number
- [ ] Do not send bookings to a restaurant server in this version

## Phase 4 - Pre-order
- [ ] Let the guest save selected menu items as a pre-order on the device
- [ ] Let the guest edit selected items and quantities before saving
- [ ] Show the order total
- [ ] Do not send pre-orders to the kitchen in this version; kitchen delivery
      is planned for a future version

## Phase 5 - My bookings
- [ ] Show each booking's date, time, seating area, area cost and number of
      guests
- [ ] Show any saved pre-order and its total with the booking
- [ ] Let the guest edit booking details and pre-ordered meals
- [ ] Let the guest cancel a booking and remove it from My Bookings

Later (not planned yet): sending pre-orders to the kitchen, online payment,
refunds, cancellation fees, reviews, and loyalty points.
