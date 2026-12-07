# Little Lemon Capstone

A responsive restaurant website and table reservation application built with React for the Meta Front-End Developer Professional Certificate capstone project.

## Preview

![Little Lemon Homepage](docs/home-desktop-preview.png)

[Booking Page](docs/booking-desktop-preview.png) |
[Mobile Layout](docs/home-mobile-preview.png) |
[Booking Confirmation](docs/confirmation-desktop-preview.png)

## Features

- Restaurant homepage with seasonal specials and restaurant information.
- Responsive navigation and page layouts.
- Interactive table reservation form.
- Dynamic reservation times based on the selected date.
- Client-side form validation with meaningful error messages.
- Reservation confirmation with a booking summary.
- Session storage for retaining the latest reservation.
- Accessible form controls and keyboard navigation.
- Unit and component tests.

## Technology Stack

- React 18
- Create React App
- React Router
- JavaScript
- HTML5 and CSS3
- CSS Grid and Flexbox
- React Hooks
- Jest
- React Testing Library

## Getting Started

### Prerequisites

- Node.js 20 or 22
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/alvaro-cleavant/little-lemon-capstone.git
```

Navigate to the project directory:

```bash
cd little-lemon-capstone
```

Install the dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Application Routes

| Route                | Description              |
| -------------------- | ------------------------ |
| `/`                  | Restaurant homepage      |
| `/booking`           | Table reservation form   |
| `/confirmed-booking` | Reservation confirmation |

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── BookingForm.js
│   ├── BookingForm.test.js
│   ├── Chicago.js
│   ├── Footer.js
│   ├── Header.js
│   ├── Hero.js
│   ├── Main.js
│   ├── Nav.js
│   └── Specials.js
├── pages/
│   ├── HomePage.js
│   ├── BookingPage.js
│   └── ConfirmedBooking.js
├── utils/
│   ├── api.js
│   ├── booking.js
│   └── booking.test.js
├── App.js
├── App.test.js
├── index.js
├── index.css
└── setupTests.js
```

## Booking System

The reservation form allows users to select:

- Reservation date
- Available time
- Number of guests (1–10)
- Occasion (Birthday or Anniversary)

The `BookingPage` component manages available reservation times using the `useReducer` hook.

The `BookingForm` component manages user input through controlled components and dispatches updates when the selected date changes.

After a successful submission, users are redirected to a confirmation page displaying their reservation details.

## Form Validation

The booking form handles the following scenarios:

- Missing required fields.
- Invalid or past reservation dates.
- Unavailable reservation times.
- Guest counts outside the permitted range.
- Non-integer guest counts.
- Invalid occasion values.
- Submission failures.
- Duplicate submissions while a request is pending.

Validation errors are displayed alongside the relevant form fields.

## API Integration

The application uses a local adaptation of the course-provided mock API.

- `fetchAPI(date)` retrieves available reservation times.
- `submitAPI(formData)` simulates submitting a reservation.

[Original course API](https://raw.githubusercontent.com/courseraap/capstone/main/api.js)

The API is intended for educational purposes. Reservations are simulated and are not stored on a real server.

## UX/UI Design

The application follows the Little Lemon brand identity, using its original color palette, typography and restaurant imagery.

### Brand Colors

| Color          | Hex       |
| -------------- | --------- |
| Primary Green  | `#495E57` |
| Primary Yellow | `#F4CE14` |
| Peach          | `#EE9972` |
| Light Peach    | `#FBDABB` |
| Light Gray     | `#EDEFEE` |
| Charcoal       | `#333333` |

### Typography

- Markazi Text — Headings
- Karla — Body text

### Design Resources

- [Design Rationale](docs/DESIGN.md)
- [Brand Style Guide](docs/brand-style-guide.png)
- [Original Homepage Reference](docs/original-homepage-reference.png)
- [Desktop and Mobile Wireframes](docs/wireframes.svg)

The design documentation includes low-fidelity wireframes and desktop and mobile layout previews.

## Accessibility

The application incorporates accessibility considerations, including:

- Semantic HTML elements.
- Descriptive image alternative text.
- Associated form labels.
- ARIA attributes for validation errors.
- Visible keyboard focus indicators.
- Skip-to-content navigation.
- Reduced-motion support.
- Responsive layouts for different screen sizes.

## Testing

Run the automated tests using:

```bash
npm test -- --watchAll=false
```

The project includes 21 test cases covering:

- Component rendering.
- Reservation time initialization.
- Reservation time updates.
- Form validation.
- Invalid guest counts.
- Unavailable reservation times.
- Successful and failed submissions.
- Navigation and booking confirmation.

## Production Build

To generate a production-ready build:

```bash
npm run build
```

The production files will be generated in the `build` directory.

When deploying the application, configure the hosting service to serve `index.html` for React Router routes.

## Acknowledgments

This project was developed as part of the Meta Front-End Developer Professional Certificate on Coursera.

Little Lemon branding, restaurant imagery and the mock booking API are based on the course-provided materials.

This application is an educational demonstration and does not process real restaurant reservations.
