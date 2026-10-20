# TOBAFRICA Frontend

A React + Vite frontend for the TOBAFRICA platform, designed to support event discovery, registration, user authentication, dashboard experiences, and profile management for attendees and creators.

## Overview

This application provides the web interface for TOBAFRICA, including:

- user signup and login
- Google authentication support
- password reset and account recovery
- event discovery and registration flows
- attendee dashboard and event management
- creator/admin dashboard experiences
- profile, security, and photo settings
- analytics and event summary views
- responsive UI built with modern React tooling

## Tech Stack

- React 19
- Vite
- JavaScript
- Redux Toolkit
- React Router DOM
- MUI / Emotion
- Tailwind CSS
- Chart.js + Recharts
- Axios
- Framer Motion
- Google OAuth support
- JWT-based auth
- QR code generation with `qrcode.react`
- Excel export via `xlsx`

## Project Structure

```bash
.
├── .github/
├── .vite/
├── public/
│   ├── eventImages/
│   ├── images/
│   └── profileImages/
├── src/
│   ├── Auth/
│   ├── Components/
│   │   ├── ContactPage/
│   │   └── Dashboards/
│   │       ├── Attendee/
│   │       └── Creator/
│   ├── Pages/
│   ├── Services/
│   ├── Store/
│   ├── Styles/
│   ├── Utils/
│   ├── App.css
│   ├── App.jsx
│   ├── Routes.jsx
│   └── main.jsx
├── .editorconfig
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── LICENSE
├── netlify.toml
├── nginx.conf
├── package.json
├── package-lock.json
├── README.md
├── setup.js
├── vite.config.js
└── .vite
```

## Features

### Authentication and Account Access
- sign up for different user types
- login flow with email/password
- password reset and new password screens
- Google sign-in support
- token-based session handling

### Event Experience
- event discovery and browsing
- event registration workflows
- attendee dashboard for managing upcoming and attended events
- creator-focused event management views

### User Profiles and Settings
- profile management
- security settings
- profile photo upload/update
- dashboard personalization

### Analytics and Payment Views
- dashboard summaries
- charts and data visualizations
- payment-related UI and account actions

## Prerequisites

- Node.js 18+
- npm 9+

## Installation

```bash
git clone https://github.com/solomonojox/tobafrica-frontend.git
cd toafrica-frontend
npm install
```

## Environment Variables

This app expects environment variables for API and external integrations. A sample file is provided in `.env.example`.

```bash
VITE_APP_GOOGLE_API_TOKEN=enter google api token
VITE_APP_API_BASE_URL='enter api base url'
VITE_APP_CLOUDINARY_ID='enter cloudinary id'
```

These values are used for Google auth and backend connectivity.

## Running the App

### Development

```bash
npm run dev
```

The app will typically run on:

```bash
http://localhost:5173
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## Deployment Notes

This repository includes deployment support for:

- Netlify via `netlify.toml`
- Nginx via `nginx.conf`

This makes it suitable for static hosting or containerized deployment.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Notes

TOBAFRICA is structured as a full event platform frontend with attendee and creator experiences, authentication flows, and event-driven user journeys. The project is built to connect to a backend API and external services such as Google auth and Cloudinary media hosting.
