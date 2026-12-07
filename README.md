# Little Lemon Capstone

A responsive React restaurant website and table reservation demonstration for the Meta Front-End Developer Capstone. The focus is the booking workflow, not an ordering platform or a production restaurant system.

## Run locally

Install Node.js 20 or 22 and npm. In the project directory:

```sh
npm install
npm start
```

Open http://localhost:3000. For the tests and production build:

```sh
npm test -- --watchAll=false
npm run build
```

The project uses Create React App (react-scripts 5), React 18, React Router 6, plain CSS and React Testing Library. The course asks for Create React App, so the project retains that tooling even though CRA is deprecated. `npm install` generates a lockfile; commit that lockfile with the project. No real credentials are needed.

## Main features

- `/`: restaurant introduction, seasonal specials and restaurant story.
- `/booking`: controlled date, time, guests and occasion inputs. `BookingPage` holds the available times reducer and passes its state and dispatch to `BookingForm`.
- `/confirmed-booking`: successful booking summary; session storage keeps the latest demo booking during refreshes in the same tab.
- Responsive layout, semantic landmarks, labeled fields, visible keyboard focus, skip link, associated inline errors, reduced-motion support.
- Date changes refresh the course API's times and reset the selected time. Validation handles past/invalid dates, missing or unavailable times, guest counts outside 1–10 (including decimals), invalid occasions and empty availability. Submission errors allow retry.

## API

`src/utils/api.js` adapts the [official course API](https://raw.githubusercontent.com/courseraap/capstone/main/api.js) to local ES module exports so the application and tests do not depend on executing a remotely hosted script. The mock uses the day of the month to generate time slots, and `submitAPI` always returns true. Failure handling is exercised with mocked responses. There is no server, real table inventory or persistent reservation service; the application does not prevent double bookings across users. Times are the course's simulated time slots, not real-world restaurant availability. Date validation uses the browser's local calendar date. Session storage is optional and is not a booking database.

## Design

See `docs/brand-style-guide.png`, `docs/original-homepage-reference.png`, `docs/wireframes.svg` and `docs/DESIGN.md`. The homepage adapts the course-provided mobile reference for a responsive layout. Import the wireframe SVG into Figma and customize the design there; no editable native Figma project is included. Image assets came from the supplied course design archive. Menu names and prices are sample content. Markazi Text and Karla are loaded from Google Fonts with local system fallbacks.

## Structure

- `src/components`: shared layout, menu and booking form.
- `src/pages`: homepage, reservation and confirmation routes.
- `src/utils`: course API, date helpers, reducer and validation.
- `*.test.js`: unit and component tests for booking state, validation and submission/navigation.

## Manual review

1. Open the homepage at desktop and mobile widths; check navigation, images and layout.
2. Choose Reserve a table, change the date and verify that available time options are refreshed and selection cleared.
3. Attempt submission without a time; try a past date, 0, 11 and fractional guests. Verify clear messages and that the form does not submit.
4. Select a valid date, time, guests and occasion; submit and verify the confirmation summary.
5. Refresh the confirmation page and verify the summary persists in the same browser tab.
6. Navigate using the keyboard and check focus indicators, input labels and error messages.
7. Run the automated tests and production build.

If deploying the production build with BrowserRouter, configure the host to serve `index.html` for unknown application paths.

## Git

If you already initialized a CRA project and Git repository, copy these project files into it (keep its `.git` directory). Review the changes, install dependencies, test, then commit the work. Do not commit `node_modules` or `build`.

## Verification status

The reference source and tests are included. Installation, CRA test execution, production build and browser testing must be completed locally because the preparation environment could not reach the npm registry. No GitHub repository has been created or pushed by this project package.

Preparation checks: 19 JavaScript/JSX files parsed without syntax errors; 16 standalone assertions of API/date/reducer/validation behavior passed. Static Chromium layout previews at 1440 and 390 pixels showed no horizontal overflow. These checks do not substitute for running the Jest/React Testing Library suite or testing navigation and form interaction in the real application.
