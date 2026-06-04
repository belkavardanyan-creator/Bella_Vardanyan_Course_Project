# Bella Vardanyan Course Project

This project is split into:

- `frontend/`: Vite + React (HTML/CSS/JS via React components)
- `backend/`: PHP API + MySQL schema

The app now includes:

- Clickable actions across home/network/jobs/events UI
- Search + profession filters for professionals
- Database-backed professional list and connect/disconnect actions
- Immediate persistence: connection changes are saved to MySQL right away and remain after restart

## 1) Database setup (MySQL / MariaDB)

1. Create the database + tables by running `backend/database.sql`.
   - Example (MySQL CLI):
     - `mysql -u root -p < backend/database.sql`
2. Update database credentials in `backend/config.php` (or set env vars `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`).
3. `database.sql` also seeds the `professionals` table if it is empty.

## 2) Run with Makefile (recommended)

From the project root:

- `make install`
- `make backend` (terminal 1)
- `make frontend` (terminal 2)

Then open:

- Frontend: `http://127.0.0.1:5173`
- Backend: `http://127.0.0.1:8000`

## 3) Manual run (without Makefile)

Backend:

- `cd backend`
- `php -S 127.0.0.1:8000`

Frontend:

- `cd frontend`
- `npm i`
- `npm run dev`

## 4) About `index.html` and "Go Live"

- The app entry file is `frontend/index.html`.
- To work correctly, open it through the Vite dev server (`npm run dev`) instead of opening the file directly from disk.
- If you click "Go Live", make sure it serves the `frontend` folder and not the repository root.

## 5) API endpoints used by frontend

- `POST /api/register.php`
- `POST /api/login.php`
- `GET /api/me.php`
- `GET /api/professionals.php?search=...&profession=...`
- `POST /api/toggle_connection.php`
- `GET /api/jobs.php?search=...&type=...&experience=...&industry=...`
- `POST /api/toggle_saved_job.php`
- `GET /api/events.php?search=...&type=...&locationType=...&tab=upcoming|past`
- `POST /api/toggle_event_registration.php`

