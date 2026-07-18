# AWS Route 53 Clone

A full-stack, Route 53-inspired DNS management console built for the Scaler Full Stack SDE assignment. The application lets a user sign in, create hosted zones, and manage DNS records stored persistently in SQLite.

> This is an educational clone and is not affiliated with, endorsed by, or connected to Amazon Web Services.

## Highlights

- Mock authentication with protected application routes
- Hosted zone create, read, update, delete, search, and pagination
- DNS record create, read, update, delete, and search
- Support for `A`, `AAAA`, `CNAME`, `TXT`, `MX`, `NS`, `PTR`, `SRV`, and `CAA` records
- Confirmation dialog before destructive actions and toast feedback for API operations
- Responsive console layout with Route 53-inspired navigation
- Placeholder screens for Dashboard, Traffic Policies, Health Checks, Resolver, and Profiles

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript, Tailwind CSS |
| UI utilities | Lucide React, React Hot Toast |
| API client | Axios |
| Backend | FastAPI, Pydantic, SQLAlchemy |
| Database | SQLite |

## Architecture

```text
Browser
  │
  ▼
Next.js frontend (localhost:3000)
  │  REST requests via Axios
  ▼
FastAPI backend (localhost:8000)
  │  SQLAlchemy ORM
  ▼
SQLite database (route53.db)
```

## Project structure

```text
aws-route53/
├── backend/
│   ├── app/
│   │   ├── routes/          # Hosted zone and DNS record endpoints
│   │   ├── database.py      # SQLAlchemy engine and session dependency
│   │   ├── models.py        # HostedZone and DNSRecord models
│   │   ├── schemas.py       # Request/response validation schemas
│   │   └── main.py          # FastAPI application entry point
│   ├── requirements.txt
│   └── route53.db
├── frontend/
│   ├── app/                 # Next.js pages and routes
│   ├── components/          # Layout, tables, dialogs, and modals
│   ├── services/            # Axios API wrappers
│   ├── types/               # TypeScript domain types
│   └── lib/                 # Client-side mock authentication
└── README.md
```

## Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer
- npm

## Run locally

### 1. Start the backend

From the project root, create and activate a virtual environment if one does not already exist:

```bash
cd backend
python3 -m venv venv
source venv/Scripts/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at [http://localhost:8000](http://localhost:8000), and FastAPI’s interactive documentation is available at [http://localhost:8000/docs](http://localhost:8000/docs).

### 2. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).



## Deploy the frontend

This repository contains two separate deployables. The Next.js application is
in `frontend/`, while the FastAPI application is in `backend/`. Deploy the
frontend as its own project/site; deploying the repository root makes the
hosting provider look for a root-level Node application, which causes the
platform 404 page instead of this app's `/` redirect.

- **Vercel:** import this repository, then set **Project Settings → Build and
  Deployment → Root Directory** to `frontend`. Leave the framework preset as
  Next.js and use the default `npm run build` command. Redeploy after saving.
- **Netlify:** the root-level `netlify.toml` sets the base directory to
  `frontend`. Reconnect/redeploy the site so Netlify reads that configuration;
  its Next.js runtime will detect the app automatically.
- In both providers, set `NEXT_PUBLIC_API_URL` to the public URL of the
  deployed backend (for example, `https://api.example.com`). This value is
  required at build time, so trigger a new deployment after changing it. Use
  `frontend/.env.example` as the variable template; never commit `.env.local`.

After deployment, visiting `/` should redirect to `/login`. Sign in with the
demo credentials below before opening protected routes.

### Demo credentials

The application uses client-side mock authentication for the assignment:

```text
Username: admin
Password: admin
```

The login state is kept in browser local storage. It is not production authentication and should be replaced with a server-side authentication system for a real deployment.

## Application routes

| Route | Purpose |
| --- | --- |
| `/login` | Mock login page |
| `/hosted-zones` | Hosted zone list, search, pagination, and CRUD actions |
| `/hosted-zones/[zoneId]` | DNS records belonging to the selected hosted zone |
| `/dashboard` | Demo dashboard placeholder |
| `/traffic-policies`, `/health-checks`, `/resolver`, `/profiles` | Demo placeholder pages |

`[zoneId]` is a Next.js dynamic route segment. For example, opening `/hosted-zones/2` displays the records for hosted zone `2`.

## API reference

### Hosted zones

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/hosted-zones?search=` | List hosted zones; optionally filter by name or description |
| `POST` | `/hosted-zones` | Create a hosted zone |
| `GET` | `/hosted-zones/{zone_id}` | Retrieve one hosted zone |
| `PUT` | `/hosted-zones/{zone_id}` | Update one hosted zone |
| `DELETE` | `/hosted-zones/{zone_id}` | Delete a hosted zone and its records |

### DNS records

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/hosted-zones/{zone_id}/records?search=` | List/search records in a hosted zone |
| `POST` | `/hosted-zones/{zone_id}/records` | Create a DNS record |
| `GET` | `/records/{record_id}` | Retrieve one DNS record |
| `PUT` | `/records/{record_id}` | Update one DNS record |
| `DELETE` | `/records/{record_id}` | Delete one DNS record |

### Example request

```http
POST /hosted-zones/1/records
Content-Type: application/json

{
  "name": "www.example.com",
  "type": "A",
  "value": "192.0.2.10",
  "ttl": 300
}
```

## Data model

```text
HostedZone (1) ───────────< DNSRecord (many)
  id                         id
  name                       zone_id
  description                name, type, value, ttl
```

Deleting a hosted zone deletes its associated records through the SQLAlchemy relationship cascade.



## Future improvements

- Server-side authentication with secure sessions or JWTs
- Server-side pagination and sorting
- AWS-style routing policies and alias records
- Bulk record operations and zone-file import/export
- Automated tests and CI
- Role-based access control and audit logging

## License

Created for the Scaler Full Stack SDE assignment and intended for educational use.
