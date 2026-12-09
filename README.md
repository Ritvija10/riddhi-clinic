# Riddhi Clinic

Next.js 15 dermatology site. Appointments are booked over WhatsApp.

## Run
```bash
npm install
npm run dev   # http://localhost:3000
```
No environment variables are required. Optionally copy `.env.example` to `.env.local` to change the timezone.

## How booking works
The form on `/contact` validates name, email, age and date (today up to 2 days ahead), then opens WhatsApp to the clinic
number (`WHATSAPP_NUMBER` in `src/data/content.ts`) with the details pre-filled, and shows a success popup.
There is no backend and no email.
