# CardWise API contract outline

Base path: `/api/v1`

## Health
- `GET /health`

## Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

## Catalogue and cards
- `GET /banks`
- `GET /banks/:id/cards`
- `GET /cards/catalog`
- `POST /cards/bin-lookup`
- `GET /me/cards`
- `POST /me/cards`
- `PATCH /me/cards/:id`
- `DELETE /me/cards/:id`

## Search and offers
- `GET /search?q=`
- `GET /merchants`
- `GET /products`
- `GET /offers`
- `GET /offers/:id`

## Recommendations
- `POST /recommendations`

## Admin
- `GET /admin/offers`
- `POST /admin/offers`
- `POST /admin/offers/:id/verify`
- `POST /admin/offers/:id/publish`
- `GET /admin/ingestion/runs`

All monetary request and response values should be decimal strings in INR.
