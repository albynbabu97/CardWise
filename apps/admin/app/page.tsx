const metrics = [
  ["Active offers", "—", "Connect the API to load live metrics"],
  ["Verified offers", "—", "Verification coverage"],
  ["Pending review", "—", "Offers awaiting admin review"],
  ["Ingestion health", "Not connected", "Worker status"]
];

export default function Dashboard() {
  return (
    <main style={{ maxWidth: 1100, margin: "48px auto", padding: 24 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ color: "#64748b", marginBottom: 8 }}>CARDWISE / ADMIN</p>
          <h1 style={{ margin: 0 }}>Overview</h1>
          <p style={{ color: "#64748b" }}>Offer intelligence and ingestion operations.</p>
        </div>
        <span style={{ background: "#e2e8f0", padding: "8px 12px", borderRadius: 20 }}>Development starter</span>
      </header>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginTop: 32 }}>
        {metrics.map(([label, value, detail]) => (
          <article key={label} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
            <p style={{ color: "#64748b", marginTop: 0 }}>{label}</p>
            <h2>{value}</h2>
            <small style={{ color: "#64748b" }}>{detail}</small>
          </article>
        ))}
      </section>
      <section style={{ marginTop: 28, background: "white", border: "1px solid #e2e8f0", borderRadius: 14, padding: 24 }}>
        <h2>Next steps</h2>
        <ol style={{ lineHeight: 1.9, color: "#475569" }}>
          <li>Connect admin authentication and role-based access.</li>
          <li>Build offer review and source management screens.</li>
          <li>Connect dashboard metrics to the CardWise API.</li>
        </ol>
      </section>
    </main>
  );
}
