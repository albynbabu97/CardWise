# Security checklist

- [ ] Never collect/store full PAN, CVV, PIN or expiry.
- [ ] Hash passwords with Argon2id or use a trusted identity provider.
- [ ] Use short-lived access tokens and rotating refresh tokens.
- [ ] Enforce user-scoped access on every card and history endpoint.
- [ ] Enforce RBAC on admin routes.
- [ ] Keep worker endpoints separate from public application routes.
- [ ] Use outbound worker connections and short-lived credentials.
- [ ] Rate-limit authentication, BIN lookup and public search.
- [ ] Keep secrets outside Git.
- [ ] Encrypt backups and test restoration.
- [ ] Preserve offer source evidence and audit revisions.
- [ ] Review source terms before automated collection.
