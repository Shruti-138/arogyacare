# ArogyaCare

![CI](https://github.com/Shruti-138/arogyacare/actions/workflows/ci.yml/badge.svg)

**Care That Connects** - a smart hospital appointment and patient management platform.

## Features

**Patients**
- Find doctors by name, specialty and hospital, and browse the hospitals directory
- Book in-person or video appointments, join the video call from the appointment page, and cancel
- In-app reminders for appointments in the next 24 hours
- Save favourite doctors, send enquiries and read the replies
- Prescriptions, lab reports with Normal, High and Low flags, receipts and printable PDFs
- Edit your profile and change your password

**Doctors**
- Dashboard with upcoming and completed appointments
- Mark visits completed, write prescriptions, add lab reports and answer enquiries
- Set working days, hours and appointment length

**Hospital admins**
- Dashboard with totals, add doctors, activate or deactivate doctors
- Reports with charts, CSV export of appointments and an activity log

**Everyone**
- English, Hindi and Punjabi
- Custom 404 and error pages, a back-to-top button and a light theme
- Login rate limiting, security headers, automatic tests and a GitHub Actions build check

## Tech stack

Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma

## Run it locally

**Requirements:** Node.js 20 or newer, PostgreSQL and Git.

Download the project and install it:

    git clone https://github.com/Shruti-138/arogyacare.git
    cd arogyacare
    npm install

Create a `.env` file in the project folder (copy `.env.example` and fill in your own values), then set up the database and start the website:

    npx prisma migrate dev
    npx tsx prisma/seed.ts
    npm run dev

Open **[http://localhost:3000](http://localhost:3000)** in your browser. This link works on your own computer while `npm run dev` is running.
## Pages

These links work on your own computer while `npm run dev` is running. Addresses with `[id]` need a real id, so open them from a link inside the app.

| Page | Link |
|---|---|
| Home | [localhost:3000/](http://localhost:3000/) |
| Change password | [localhost:3000/account/password](http://localhost:3000/account/password) |
| Admin dashboard | [localhost:3000/admin](http://localhost:3000/admin) |
| Activity log (admins) | [localhost:3000/admin/activity](http://localhost:3000/admin/activity) |
| Manage doctors (admins) | [localhost:3000/admin/doctors](http://localhost:3000/admin/doctors) |
| Add a doctor (admins) | [localhost:3000/admin/doctors/new](http://localhost:3000/admin/doctors/new) |
| Reports with charts (admins) | [localhost:3000/admin/reports](http://localhost:3000/admin/reports) |
| My appointments (patients) | [localhost:3000/appointments](http://localhost:3000/appointments) |
| Working hours (doctors) | [localhost:3000/availability](http://localhost:3000/availability) |
| Doctor dashboard | [localhost:3000/dashboard](http://localhost:3000/dashboard) |
| Find a doctor | [localhost:3000/doctors](http://localhost:3000/doctors) |
| Doctor profile and booking | `/doctors/[id]` |
|  | [localhost:3000/enquiries](http://localhost:3000/enquiries) |
|  | [localhost:3000/enquiry](http://localhost:3000/enquiry) |
| Favourite doctors | [localhost:3000/favorites](http://localhost:3000/favorites) |
| Hospitals directory | [localhost:3000/hospitals](http://localhost:3000/hospitals) |
| Add lab reports (doctors) | [localhost:3000/lab](http://localhost:3000/lab) |
| Lab report PDFs | [localhost:3000/lab-report](http://localhost:3000/lab-report) |
| One lab report, printable | `/lab-report/[id]` |
| Lab reports (patients) | [localhost:3000/lab-reports](http://localhost:3000/lab-reports) |
| Sign in | [localhost:3000/login](http://localhost:3000/login) |
|  | [localhost:3000/my-enquiries](http://localhost:3000/my-enquiries) |
|  | `/prescription/[id]` |
| Prescriptions (patients) | [localhost:3000/prescriptions](http://localhost:3000/prescriptions) |
| My profile (patients) | [localhost:3000/profile](http://localhost:3000/profile) |
|  | `/receipt/[id]` |
|  | [localhost:3000/receipts](http://localhost:3000/receipts) |
| Patient sign up | [localhost:3000/register](http://localhost:3000/register) |
|  | [localhost:3000/schedule](http://localhost:3000/schedule) |

## Sample accounts

Running `npx tsx prisma/seed.ts` creates these accounts for local testing. All of them use the password `Password@123`.

| Email | Role |
|---|---|
| admin@arogyacare.test | Hospital admin |
| neha.sharma@arogyacare.test | Doctor (Cardiology) |
| rahul.verma@arogyacare.test | Doctor (Dermatology) |
| anil.mehta@arogyacare.test | Doctor (General Medicine) |
| shruti@arogyacare.test | Patient |

These accounts are for local development only. Never keep these passwords on a live website.

## Project structure

    arogyacare/
    |-- app/                 Pages of the website
    |   |-- components/      Header, footer, hero and other shared pieces
    |   |-- doctors/         Doctor list and doctor profile with booking
    |   |-- appointments/    Patient appointments
    |   |-- prescriptions/   Patient prescriptions
    |   |-- lab-reports/     Patient lab reports
    |   |-- lab/             Doctors add lab reports
    |   |-- dashboard/       Doctor dashboard
    |   |-- admin/           Admin dashboard and add-doctor form
    |   |-- login/           Sign in
    |   |-- register/        Patient sign up
    |   `-- api/health/      Database check
    |-- lib/                 Database, sessions, email, video rooms and helpers
    |   `-- messages/        English, Hindi and Punjabi text
    |-- prisma/              Database schema, migrations and sample data
    |-- public/              Images
    `-- README.md
## Environment settings

The project reads these settings from a `.env` file. That file holds secrets, so it is never uploaded to GitHub. Copy `.env.example` to `.env` and fill in your own values.

| Setting | Required | What it is |
|---|---|---|
| `DATABASE_URL` | Yes | Link to your PostgreSQL database |
| `SESSION_SECRET` | Yes | Long random text used to sign login cookies |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | No | Email server settings. Without them, emails are printed in the terminal instead of being sent |
| `MAIL_FROM` | No | The "from" address used in emails |

Make a random `SESSION_SECRET` with:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

## Live demo

The website has not been deployed yet. A public link will be added here after deployment.
## Author

Shruti Sharma

## Tests and CI

- Run the unit tests with `npm test` (Vitest). They cover the lab result flags and the appointment time slots.
- Check types with `npx tsc --noEmit` and build with `npm run build`.
- Every push to `main` runs these checks on GitHub Actions. The status badge at the top of this file shows the result.
