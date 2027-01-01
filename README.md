<h1 align="center">Vetia Admin</h1>

<p align="center">
  A patient manager for veterinary clinics, with a validated form, search and filters, and local persistence.
</p>

<p align="center">
  <a href="https://vetia-admin-sxc.vercel.app"><strong>Live demo</strong></a> ·
  <a href="https://github.com/softXcruz/brasa-pos/issues">Report a bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Zustand-443E38" alt="Zustand">
  <img src="https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white" alt="Zod">
</p>

![Vetia patient list](./public/img/main.webp)

| Form validation | Dark theme | Mobile |
| --- | --- | --- |
| ![New patient form with validation errors](./public/img/form.webp) | ![Dark theme](./public/img/dark.webp) | ![Mobile view](./public/img/mobile.webp) |

## About

I built this to practice global state and forms in React with TypeScript: creating, editing and deleting patients, validating their data against a schema and keeping it after a reload.

This is a front-end demo. Patients are saved only in your browser, and the navigation links, notifications, user menu and the "Call" and "Msg" buttons are interface only.

## What it does

- Registers, edits and deletes patients.
- Validates the form and shows an error under each invalid field.
- Searches by patient or owner name, ignoring accents and capital letters.
- Filters patients by species and sex.
- Calculates each patient's age from the birth date.
- Saves patients and the theme in `localStorage`.
- Light and dark themes, responsive layout.

## Run it locally

You need Node.js `^20.19.0` or `>=22.12.0`.

```bash
git clone https://github.com/softXcruz/vetia-admin.git
cd vetia-admin
npm install
npm run dev
```

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS v4, shadcn/ui and Base UI
- Zustand
- React Hook Form and Zod
- date-fns, Sonner and Lucide

## Technical decisions and what I learned

**Zustand for global state.** The patient list, the patient being edited and the form's open state live in one store, so cards and the form use it without passing props down.

**Persistence with middleware.** Zustand's `persist` saves the store to `localStorage`. Dates come back as text, so they are converted to `Date` again before being used.

**One form to create and edit.** The active patient's ID decides the mode, and `reset` loads the patient's data or empty values when the form opens.

**One schema for validation and types.** The Zod schema validates the form, and the TypeScript types are inferred from it.

**Filtered results are derived.** The visible list is calculated from the patients and the filters instead of being stored separately.

## Credits

Built by [softXcruz](https://github.com/softXcruz). Patients and owners shown in the screenshots are fictional.
