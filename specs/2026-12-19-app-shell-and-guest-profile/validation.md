# Validation - App shell and guest profile

The feature is ready to merge when the checks below pass and every in-scope
requirement in `requirements.md` is met.

## Type and project checks
- [ ] Run `npx tsc --noEmit` from the Expo project root; it exits successfully.
- [ ] Run `npx expo start`; the app opens without a startup error.
- [ ] Confirm the Expo Router routes render on Android and iPhone in Expo Go.
- [ ] Confirm no dependencies were added beyond the Expo template requirements
      and AsyncStorage approved in `specs/tech-stack.md`.

## First-launch profile flow
- [ ] With no saved profile, launch the app and confirm profile setup appears
      before Home.
- [ ] Submit an empty name and confirm an inline error appears and no profile
      is saved.
- [ ] Submit a name containing only spaces and confirm it is rejected.
- [ ] Submit fewer or more than nine phone digits after `+998` and confirm an
      inline error appears and no profile is saved.
- [ ] Submit a valid name and nine digits; confirm the profile saves as the
      canonical `+998` number and the app opens Home.
- [ ] Force-close and relaunch the app; confirm it opens Home without showing
      setup again.
- [ ] Confirm the Home, Menu and Contacts tabs are reachable. Menu and Contacts
      may show only their planned placeholders in this phase.
- [ ] Confirm the setup screen uses large readable text, clear errors and a
      large Continue button.
- [ ] Confirm there is no password, SMS verification or network submission.

## Merge criteria
- [ ] All type and project checks pass.
- [ ] All first-launch and returning-guest checks pass on both target platforms.
- [ ] Existing README, specs and design files remain in the repository.
- [ ] No features from later roadmap phases were implemented.
- [ ] The change is on `phase-1-app-shell-and-guest-profile` and the working
      tree has no unrelated changes.
