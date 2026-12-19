# Requirements - App shell and guest profile

## Context

This is Phase 1, "App shell and guest profile," in `specs/roadmap.md`.
Stakeholders want an easy first-use flow with large readable controls. The
current repository contains the project documents and designs but no Expo
application files, so this phase includes creating the Expo app shell.

The Expo tabs template is the chosen starter because it provides TypeScript
and Expo Router routes. Keep dependencies to the Expo template requirements
and the already approved AsyncStorage package; do not add unrelated libraries.

## Scope

### In scope
- Create the Expo TypeScript app shell with Expo Router.
- Provide Home, Menu and Contacts tab routes.
- Show a profile setup screen before Home on first launch.
- Collect and locally save the guest's name and Uzbekistan phone number.
- Load an existing local profile and skip setup on later launches.
- Use simple placeholder content for Home, Menu and Contacts; later phases
  implement their full designs and behavior.

### Out of scope
- Passwords, online accounts, SMS codes or phone ownership checks.
- Profile editing or multiple guest profiles on one app installation.
- The full Home screen, including its restaurant photo, hours and actions.
- Menu data or menu behavior, Contacts content, table booking, pre-orders or
  My Bookings.
- Sending profile data to a server or any other device.

## Decisions

- The profile is required before a guest enters the app for the first time.
- The profile has a name and phone number. The name must not be blank after
  trimming whitespace.
- Uzbekistan numbers use country code `+998` followed by exactly nine national
  digits. Show `+998` as a fixed prefix and collect the nine digits in the
  phone field. Save the canonical value as `+998` plus those nine digits.
- The ITU national numbering plan specifies a nine-digit number length,
  excluding Uzbekistan's `+998` country code:
  [ITU National Numbering Plans - Uzbekistan](https://www.itu.int/dms_pub/itu-t/oth/02/02/T02020000E10002PDFE.pdf).
- Save one `Customer` profile on the device using AsyncStorage, as defined in
  `specs/tech-stack.md`.
- A first launch without a saved profile opens setup. A valid save navigates
  to Home. Later launches with a saved profile open Home directly.
- The Home, Menu and Contacts routes exist in this phase. Menu and Contacts
  show simple placeholders; Phase 2 and Phase 3 add their planned content.
- The Home wireframe guides the later full Home screen. There is no profile
  wireframe, so use a simple name/phone form and Continue button, styled with
  the large text and controls requested by stakeholders.

## User-visible behavior

1. On first launch, show the profile setup screen before the tab shell.
2. The guest enters a name and nine phone digits after the visible `+998`
   prefix.
3. Continue saves valid values locally and opens Home.
4. A blank name or phone value with fewer or more than nine digits shows a
   clear inline error and does not save the profile.
5. If local saving fails, show an understandable error and let the guest
   retry; do not navigate to Home as if the profile was saved.
6. On later launches, load the saved profile and open Home without asking the
   guest to enter it again.
7. No profile information leaves the device.

## Dependencies and constraints

- React Native with Expo and TypeScript.
- Expo Router for the Home, Menu and Contacts routes.
- AsyncStorage for the local profile.
- React Native `StyleSheet` for styling.
- Preserve existing `README.md`, `AGENTS.md`, `docs/` and `specs/` while
  adding the Expo project files.
- Do not implement features from later roadmap phases.
