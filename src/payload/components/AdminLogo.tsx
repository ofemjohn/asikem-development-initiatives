/* eslint-disable @next/next/no-img-element */
// Branding shown on the admin login screen and in the admin navigation.

export function AdminLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <img src="/logo-emblem.png" alt="" width={64} height={60} />
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "0.06em", color: "var(--theme-text)" }}>ASIKEM</div>
        <div style={{ marginTop: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", opacity: 0.7 }}>
          WEBSITE ADMIN
        </div>
      </div>
    </div>
  );
}

export function AdminIcon() {
  return <img src="/logo-emblem.png" alt="Asikem" width={28} height={26} />;
}
