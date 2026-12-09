# Campusly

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

The app starts with sample events. Data is saved in the current browser and can be reset by clearing the `campus-events` and `campus-registrations` local-storage entries.
