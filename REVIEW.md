# Website review — September 2026

## Changes

- Updated the About address to the supplied Plot No. 442 address, with a shared constant used by the footer, contact page, and admin settings defaults.
- Added homepage calls to action and a four-column desktop services layout; improved mobile contact spacing and added a maps link.
- Made navigation usable by keyboard and touch, kept tablet navigation compact, added a skip link, and respected reduced-motion preferences.
- Fixed route scroll restoration, page titles, article skeleton rendering, and missing publication-date sorting fallbacks.
- Resolved the 46 baseline ESLint errors without disabling lint rules; stabilized admin data loaders and separated the authentication hook from its provider.
- Prevented stale asynchronous admin checks from applying to a different signed-in user.
- Corrected Firestore rules so authenticated admins can read drafts while public reads remain limited to published records.

## Verification and deployment

`npm run lint` and `npm run build` pass. Responsive browser smoke checks cover public routes, the not-found page, and admin login at phone, tablet, and desktop widths. Contact validation is checked without creating a production submission.

The Firestore rules change requires a separate Firebase rules deployment. Authenticated admin operations, real submissions/uploads, and rule enforcement were not exercised against production data. Existing database settings are not overwritten by changing their code defaults.
