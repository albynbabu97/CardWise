# CardWise architecture

## Deployment boundary
Cloud hosts the public API, admin web application, PostgreSQL, Redis and scheduler.
Homelab hosts outbound-only ingestion/browser/extraction workers.

## Reliability
- Public search and recommendations use persisted offers only.
- Homelab outage must not interrupt public API availability.
- Cloud scheduler owns job creation and leases.
- Workers claim jobs, heartbeat and submit idempotent results.
- Uncertain or conflicting extracted offers enter review.

## Financial correctness
- Decimal arithmetic only.
- Never assume unknown stacking compatibility.
- Keep instant discount, cashback and reward value separate.
- Unverified offers are not guaranteed savings.
- Store source provenance and offer revision history.

## Security
Never store full PAN, CVV, PIN or card expiry. Use user-scoped authorization and role-based admin access.
