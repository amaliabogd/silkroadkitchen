# Plan - App shell and guest profile

This feature implements Phase 1 of `specs/roadmap.md` on the branch
`phase-1-app-shell-and-guest-profile`.

## Task Group 1 - Create the Expo project shell
1. Initialize the project with Expo's TypeScript tabs template, which includes
   Expo Router.
2. Preserve the existing `README.md`, `AGENTS.md`, `docs/` and `specs/` files
   while adding the Expo project files.
3. Remove starter demo content, keeping only the minimal routes needed for
   Home, Menu and Contacts.
4. Add AsyncStorage for local profile persistence, as specified in
   `specs/tech-stack.md`; do not add libraries beyond Expo template
   requirements and this approved storage package.

## Task Group 2 - Build first-launch profile setup
1. Add a profile setup screen with a name field, a Uzbekistan phone field
   using a fixed `+998` prefix, and a Continue button.
2. Require a non-empty trimmed name and exactly nine phone digits after the
   `+998` country code.
3. Show clear, readable field errors and keep the guest on the setup screen
   until valid details are saved.
4. Save the `Customer` profile on the device with AsyncStorage. Do not add a
   password, account, SMS verification or server request.

## Task Group 3 - Route guests into the app shell
1. On launch, load the saved profile before choosing the initial route.
2. If no profile exists, show profile setup. After a successful save, open
   Home and prevent Back navigation to the completed setup screen.
3. If a profile exists, open Home without showing the setup screen again.
4. Create Home, Menu and Contacts tab routes. Keep Menu and Contacts as simple
   placeholders for their later roadmap phases; Home is a minimal landing
   screen until Phase 2.

## Task Group 4 - Match the design and keep the scope small
1. Style the setup screen with the warm colors, large readable text and large
   buttons specified in `specs/tech-stack.md` and the stakeholder README.
2. Use the Home wireframe as the guide for the later full Home screen; do not
   build its photo, opening hours or action buttons in this phase.
3. Do not implement booking, menu, contacts content, profile editing or any
   backend behavior in this phase.

## Task Group 5 - Validate the feature
1. Run `npx tsc --noEmit`.
2. Start the app with `npx expo start` and check it in Expo Go on Android and
   iPhone.
3. Follow the acceptance checks in `validation.md` before requesting merge.
