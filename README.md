# Campus Event

A responsive campus event management app built with React, TypeScript, Tailwind CSS, React Router, and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Features

- Discover upcoming events with search and category/date filters.
- View event details and register as a student.
- Review and cancel registrations from **My registrations**.
- Create, edit, and delete events from **Manage events**.
- Persist event and registration data in browser local storage.
- Load each route lazily with React `lazy` and `Suspense`.
- Student sign-up and sign-in, persistent local sessions, sign-out, and admin-only event management.

The app starts with sample events. Data is saved in the current browser and can be reset by clearing the `campus-events` and `campus-registrations` local-storage entries.

### Demo administrator

- Email: `admin@campusevent.edu`
- Password: `CampusAdmin123!`

Authentication is a frontend-only assignment demo: account records and sessions live in local storage, and the admin demo account is provisioned in the browser. Passwords are stored as salted PBKDF2 hashes, but client-side role checks and local storage are not secure authentication. Use a backend identity provider and server-side authorization for production.
