# Shortly — URL Shortener

FastAPI backend for the React/Vite frontend. Includes PostgreSQL persistence, Redis cache-aside lookups, JWT authentication, redirects, and click counts.

## Run the full backend with Docker

Run these commands from the project root, where `docker-compose.yml` and `.env` are located:

```bash
docker compose up --build
```

API: http://localhost:8000  
Swagger: http://localhost:8000/docs  
Health: http://localhost:8000/health

Run your existing frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Run backend locally

Start PostgreSQL and Redis first. From the project root:

```powershell
py -m venv backend/venv
backend/venv/Scripts/activate
pip install -r backend/requirements.txt
uvicorn app.main:app --app-dir backend --reload
```

## API endpoints

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| POST | `/api/urls/shorten` | Optional |
| GET | `/api/urls` | Bearer token |
| DELETE | `/api/urls/{code}` | Bearer token |
| GET | `/api/analytics/{code}` | Bearer token |
| GET | `/{short_code}` | No |
| GET | `/health` | No |

Registration JSON: `{"username":"Sam","email":"sam@example.com","password":"password123"}`  
Login JSON: `{"email":"sam@example.com","password":"password123"}`  
Shorten JSON: `{"original_url":"https://example.com/some/long/path"}`

Login returns `access_token` and `token_type`. Shortening returns `original_url`, `short_code`, and `short_url`.

## Notes

- Short links created while logged in are associated with that user and appear in their dashboard. Anonymous links work from the landing page but are not attached to a dashboard account.
- Redis stores the URL ID and destination. PostgreSQL remains the source of truth; the redirect still checks that the link is active and not expired.
- Click events are written synchronously to PostgreSQL for this learning project. Move analytics writes to a queue/background worker for high traffic.
- `create_all()` is used for initial development. Add Alembic migrations before evolving a production schema.
- Add rate limiting, abuse prevention, URL safety checks, HTTPS, monitoring, and a strong secret before public deployment.
- `.env` contains local-only credentials. Do not commit it or reuse these credentials in production.

## Tests

```bash
pytest backend/tests
```
