# Architecture decisions

1. Modular monolith for the public API.
2. Android client uses React Native; web admin uses Next.js.
3. NestJS + TypeScript for backend.
4. PostgreSQL + Prisma for persistence.
5. Redis + BullMQ for background jobs.
6. Cloud hosts public services and source-of-truth database.
7. Homelab hosts outbound-only collection workers.
8. Calculation engine is a standalone deterministic package.
9. LLMs extract structured evidence; deterministic code validates and calculates.
10. Initial currency is INR.
11. Initial issuer coverage includes HDFC, ICICI, SBI Card, SBI, Axis, Federal, Kotak and RBL.
12. Free product; no ads or paid features in v1.
