# Little Lemon design reference

## UX objective
Enable a customer to reserve a table with minimal friction using date, time, guest count and occasion. Provide immediate validation and a clear confirmation. This is a fictional exercise, not a service for real restaurant customers.

## Navigation flow
Home → Reserve a table → Booking form → Confirmation → Back to home.

The homepage follows the supplied mobile reference: Little Lemon logo, green restaurant introduction, yellow booking CTA, and food imagery. The desktop version uses a wider two-column hero and a three-column menu grid. Small screens stack or simplify the content to avoid horizontal overflow. The booking page introduces a labeled form with four fields, then a confirmation summary. No personal information or payment is requested because the exercise only specifies those four booking fields.

## Visual system
- Primary: #495E57 green and #F4CE14 yellow.
- Secondary: #EE9972 peach, #FBDABB pale peach, #EDEFEE light neutral, #333333 charcoal.
- Headings: Markazi Text, Georgia fallback. Body: Karla, Arial fallback.
- Yellow primary buttons; visible focus; red text and borders for errors.

## Design files
- `brand-style-guide.png`: provided brand guide.
- `original-homepage-reference.png`: supplied Figma thumbnail.
- `wireframes.svg`: newly drawn desktop and mobile low-fidelity screens; editable shapes when imported into a compatible design tool. It is not a native Figma document or interactive Figma prototype.

Recreate/customize the final design in Figma, connect frames, and compare the actual browser output with those frames before documenting the design as completed.
- `*-desktop-preview.png` and `*-mobile-preview.png`: high-fidelity static previews generated from the component markup and stylesheet at 1440 px and 390 px. They use fallback fonts because the font service was not accessible. They are layout references, not screenshots of the running React app. All six static previews were checked for horizontal overflow.
