export default function Header() {
  return (
    <header
      style={{
        backgroundColor: "#0057B8",
        color: "white",
        padding: "16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1
  style={{
    margin: 0,
    fontSize: "36px",
    fontWeight: "bold",
    letterSpacing: "2px",
  }}
>
  COPPEL
</h1>

      <nav style={{ display: "flex", gap: "15px" }}>
        <span>Indumentaria</span>
        <span>Juguetería</span>
        <span>Electrodomésticos</span>
        <span>Bebés</span>
        <span>Contacto</span>
      </nav>
    </header>
  );
}