# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make the app easier to maintain |
| Framework | React Native with Expo | One codebase for Android and iPhone |
| Navigation | Expo Router | File-based routes for Home, Menu, Contacts, Tables and My Bookings |
| Data | Mock menu and seating data bundled in TypeScript files | The first version has no server |
| Device storage | AsyncStorage (`@react-native-async-storage/async-storage`) for the guest profile, bookings and pre-orders | Keeps small amounts of app data on the guest's device |
| Styling | React Native `StyleSheet` | Large readable text, big buttons and clear UZS prices for guests who benefit from a simple interface |

## Data model

The app uses these TypeScript types, based on the class diagram in
`docs/uml/class-diagram.jpg` and updated to represent area-level pricing and
local-only storage:

- **Customer**: `id: string`, `name: string`, `phone: string`. One profile is
  stored on the device; there is no password or online account.
- **SeatingArea**: `id: string`, `name: string`,
  `reservationCostUZS: number`. Names include veranda, first floor, second
  floor and basement. Prices are data values in UZS.
- **Table**: `id: string`, `number: number`, `seats: number`,
  `seatingAreaId: string`. The app chooses an available table in the guest's
  selected area.
- **MenuItem**: `id: string`, `name: string`, `category: string`,
  `description: string`, `image: ImageSourcePropType` (React Native),
  `priceUZS: number`,
  `isMainDish: boolean`, `preparationTimeMinutes: number`.
- **Booking**: `id: string`, `date: string`, `time: string`,
  `guestCount: number`, `customerId: string`, `seatingAreaId: string`,
  `tableId: string`, `areaCostUZS: number`,
  `confirmationNumber: string`, `status: BookingStatus`,
  `preOrderId?: string`.
- **BookingStatus**: `requested | confirmed | cancelled`. A booking is
  confirmed automatically after a free table is found in local data.
- **PreOrder**: `id: string`, `bookingId: string`, `items: OrderItem[]`,
  `totalUZS: number`.
- **OrderItem**: `menuItemId: string`, `quantity: number`,
  `unitPriceUZS: number`.

Main-dish pre-orders must be saved at least two hours before the booking time.
Guests may confirm a booking without a pre-order. The app stores the area cost
on the booking so the price shown later stays consistent with the confirmed
booking.

Availability is calculated from the bundled mock seating data and bookings
saved on the same device. It is not live or shared with other guests or the
restaurant. Restaurant contact destinations (phone, Telegram and Instagram)
are static app configuration values; the Contacts screen does not show a
street address.

## Running the app
- Run `npx expo start`, then scan the QR code with Expo Go, or press `w` to
  open the app in a web browser.

## What we are not using
- No backend server or shared database in the first version
- No online accounts, passwords or authentication service
- No kitchen delivery or staff interface in the first version
- No online payments, refunds or cancellation-fee collection
- No additional libraries beyond those listed in this file
