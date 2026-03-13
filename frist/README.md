## Aai Ekvira Devi Yatra 2026 – Full‑Stack Website

Full‑stack Node.js + MongoDB website for **Aai Ekvira Devi Yatra 2026** (Amode BK, Jalgaon, Maharashtra) with public festival site and admin dashboard.

### Tech Stack

- **Frontend**: Plain HTML, CSS, JavaScript (responsive, festival themed, EN/मराठी)
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)

### Project Structure

- `frontend/` – Public site + admin dashboard (`index.html`, `style.css`, `script.js`)
- `backend/` – API server
  - `server.js` – Express app entry
  - `database/db.js` – Mongo connection
  - `models/` – `Contact`, `GalleryItem`, `Announcement`, `AdminUser`
  - `controllers/` – route handlers
  - `routes/` – Express routers

### Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` in project root (copy from `.env.example`) and set:

- `MONGO_URI` – e.g. `mongodb://localhost:27017/aai-ekvira-yatra-2026`
- `PORT` – API port, default `5000`
- `JWT_SECRET` – strong random secret
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` – admin login

3. Start MongoDB locally, then run the server:

```bash
npm run dev
# or
npm start
```

4. Open the site in your browser:

- `http://localhost:5000/` – public site + admin dashboard.

### APIs (summary)

- `POST /api/contact` – submit contact form (public)
- `GET /api/contact` – list messages (admin, JWT)
- `GET /api/gallery` – list gallery items (public)
- `POST /api/gallery` – create gallery item (admin, JWT, optional file upload `mediaFile`)
- `GET /api/announcements` – list announcements (public)
- `POST /api/announcements` – create announcement (admin, JWT)
- `POST /api/admin/login` – admin login (returns JWT)

