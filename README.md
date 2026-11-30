<div align="center">

# Redbird Markets

### A better way to exchange within a community.

**Discover something useful. Give something a second life.**

A community-focused, peer-to-peer marketplace that brings discovery, conversation,<br />
meetup coordination, and payments into one experience.

[Explore the website](https://redbirdmarkets.com/) · [The experience](#the-experience) · [Architecture](#architecture) · [Run locally](#run-locally)

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=1A1A1A)
![Stripe](https://img.shields.io/badge/Stripe_Connect-635BFF?logo=stripe&logoColor=white)
![Google Maps](https://img.shields.io/badge/Google_Maps-4285F4?logo=googlemaps&logoColor=white)

</div>

---

## The idea

The things one person no longer needs are often exactly what someone nearby is looking for. Yet finding one another, establishing trust, and arranging the exchange can take place across a patchwork of disconnected tools.

Redbird Markets brings those steps together. Designed around a shared campus community, it aims to make everyday goods more accessible, give sellers a place to reach local buyers, and encourage useful items to stay in circulation longer.

**The goal is not just to publish a listing, but to support the exchange around it.**

## The experience

| Discover | Connect | Exchange |
| :--- | :--- | :--- |
| Browse listings with photos and seller details; narrow the marketplace by category, price, title, or sort order. | Start a listing-specific conversation, propose a time and place, and respond to meetup invitations. | Use the integrated card-payment flow where a seller has completed onboarding; review transactions and manage listings afterward. |

Sellers can create and edit listings, manage images and availability, onboard through Stripe Connect, and view sales and earnings. Profiles, notifications, a meeting calendar, and support resources give both sides a place to manage the rest of the interaction.

The application is designed around community-specific email registration and verification. That shared identity is intended to add accountability, **not to guarantee safety**. In the local emulator mode, the application relaxes email-verification requirements for development.

## Architecture

The platform connects a React client to Firebase services and external providers. The client handles the marketplace experience; Cloud Functions contain operations involving server-side credentials, payment events, support, and backups.

```mermaid
flowchart LR
    User["Buyer / seller"] --> App["React application"]
    App --> Auth["Firebase Authentication"]
    App --> Firestore[("Cloud Firestore")]
    App --> Storage["Cloud Storage"]
    App --> Maps["Google Maps"]
    App --> Functions["Cloud Functions"]
    App --> Analytics["Firebase Analytics"]
    Functions --> Firestore
    Functions --> Stripe["Stripe Connect"]
    Stripe -->|Payment and account events| Functions
    Functions --> Mail["Email delivery"]
    Functions --> Backup["Firestore exports"]
```

| Layer | Responsibility |
| :--- | :--- |
| **Interface** | React, React Router, JavaScript, and CSS organize the marketplace into feature-focused pages and components. |
| **Identity & data** | Firebase Authentication manages accounts; Firestore stores marketplace data; Cloud Storage holds listing and profile images. |
| **Backend** | Node.js Cloud Functions handle seller onboarding, payment and webhook operations, contact forms, account maintenance, and database exports. |
| **Integrations** | Stripe Connect and Stripe.js support seller accounts and card payments; Google Maps supports location selection; Firebase Analytics instruments usage. |

### How the pieces fit together

- **A listing becomes a conversation.** A deterministic thread ID combines the two participants and listing, so either party can return to the same conversation. Firestore listeners update messages and notifications in real time. See [`messageUtils.js`](src/utils/messageUtils.js) and [`useMessaging.js`](src/pages/DirectPage/useMessaging.js).
- **A conversation becomes a meetup.** Invitations carry the listing, participants, date, time, and location. Accepted meetings can be recorded in the calendar, which combines buyer and seller events. See [`ScheduleMeetButton.jsx`](src/components/ScheduleMeetButton.jsx) and [`calendarUtils.js`](src/utils/calendarUtils.js).
- **A purchase connects application state to Stripe.** A callable function reads the listing and seller account, creates a Payment Intent as a direct charge on the connected account, and records payment metadata. The webhook handler contains logic to update availability, create transaction records, and notify participants. The code configures a 5% platform fee; actual processing fees and availability depend on Stripe and deployment configuration. See [`stripe-endpoints.js`](functions/stripe-endpoints.js).
- **A completed listing can retain context.** Sellers can mark listings sold or archive them; the archive utility preserves listing documents for historical references rather than deleting them. See [`useMyListings.js`](src/pages/ViewMyListings/useMyListings.js) and [`archiveCleanup.js`](src/utils/archiveCleanup.js).

## Inside the repository

```text
src/
├── components/       Shared UI, checkout, maps, and meetup scheduling
├── pages/            Marketplace, account, messaging, seller, and support views
├── services/         Firebase and Stripe client setup
├── utils/            Data access, notifications, calendar, analytics, and helpers
├── constants/        Categories and shared configuration
└── data/             Meetup location data
functions/
├── index.js          Cloud Function exports and account maintenance
├── stripe-endpoints.js
├── contact-endpoints.js
└── backupFirestore.js
```

The repository also includes [development Firestore rules](firestore.dev.rules), [production-oriented Firestore rules](firestore.prod.rules), [Storage rules](storage.rules), [Firestore indexes](firestore.indexes.json), and a [Firebase emulator configuration](firebase.dev.json).

## Run locally

### Prerequisites

- Node.js 20 and npm; the Cloud Functions package specifies Node.js 20.
- The [Firebase CLI](https://firebase.google.com/docs/cli) and the [Emulator Suite prerequisites](https://firebase.google.com/docs/emulator-suite/install_and_configure), including Java for the relevant emulators.
- A separate Firebase development project and its web app configuration. Use test credentials and synthetic data.

### Setup

```bash
git clone https://github.com/neerjain04/Redbird-Market.git
cd Redbird-Market
npm ci
cd functions
npm install
cd ..
```

1. Copy [`.env.example`](.env.example) to `.env.local` and fill in the Firebase web configuration for your development project. Add a Google Maps API key if you want to use map-based location selection.
2. The Stripe client currently reads `REACT_APP_STRIPE_PUBLISHABLE_KEY`, although the template lists separate `_TEST` and `_LIVE` names. Set the former to your **test publishable key** when configuring Stripe.js. Client-side `REACT_APP_*` values are included in the browser bundle; never put secret keys there.
3. Before building a fresh clone, provide the two images imported by [`AboutUs.jsx`](src/pages/InfoPages/AboutUs.jsx): `src/assets/About_us_Image_1.jpg` and `src/assets/About_us_Image_2.jpg`. The assets directory is ignored and those files are not tracked.

Firebase's default password-reset handler returns users to the login page after the reset. To use the app's custom reset screen instead, configure the password-reset email template's action URL in the Firebase console to point to `/verify-email` on your app's authorized domain; that route forwards reset actions to `/reset-password`. See [Firebase's custom email handler guide](https://firebase.google.com/docs/auth/custom-email-handler).

Start the emulators in one terminal, replacing the project ID with your development project:

```bash
firebase emulators:start --config firebase.dev.json --project YOUR_FIREBASE_PROJECT_ID
```

In another terminal:

```bash
npm run dev:app
```

Open [localhost:3000](http://localhost:3000). This starts with an empty emulator database unless you import your own data. The app connects Auth, Firestore, and Storage to their local emulators when accessed through `localhost`; the checked-in development configuration does **not** configure a Functions emulator, and the client does **not** connect Functions to one. Callable functions can therefore reach the selected Firebase project. Use a dedicated development project and review its deployed functions before exercising those flows.

The emulator-mode checkout and parts of seller onboarding use mock behavior; this is not an end-to-end Stripe test. Real integration testing requires separately configured server-side Stripe test credentials, connected accounts, and webhook delivery. Support email and backups likewise require their own backend configuration and permissions.

### Useful commands

| Command | Purpose |
| :--- | :--- |
| `npm start` | Start the frontend using the configured Firebase services. Without emulator mode, this can access live services. |
| `npm run dev:app` | Start the frontend with emulator mode enabled. |
| `npm run dev:clean` | Start the frontend and emulators together; requires a Firebase project selection. |
| `npm test` | Launch the Create React App test runner. |
| `npm run build` | Create a production frontend build. |

The default `npm run dev` expects a local emulator export that is not tracked. The default deployment configuration, `firebase.json`, and Firebase project selection are also ignored; do not assume the deployment scripts work from a fresh clone without configuring them.

## Deployment considerations

This repository contains the implementation of a marketplace, not evidence of adoption, endorsement, or a completed security audit. Before deploying or handling real transactions, review and test the complete configuration and access model. In particular:

- The current Stripe webhook handler **does not verify webhook signatures**. It must not be relied on for production payment processing as written.
- The checked-in Storage rules allow signed-in users to modify or delete image paths without enforcing ownership. Development Firestore rules are intentionally relaxed and are not for production.
- Payment, email, backup, and deployment workflows depend on external configuration and permissions. Verify them end to end using test data and credentials before enabling live services.

---

<div align="center">

**Built by [Neer Jain](https://github.com/neerjain04)**<br />
Redbird Markets · Connecting people, extending the life of useful things.

</div>
