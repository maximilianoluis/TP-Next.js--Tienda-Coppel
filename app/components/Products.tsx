export default function Products() {
  return (
    <main style={{ padding: "40px" }}>
      
      {/* Bienvenida */}
      <section
        style={{
          backgroundColor: "#FFD200",
          padding: "30px",
          textAlign: "center",
          borderRadius: "8px",
          marginBottom: "40px",
        }}
      >
        <h2>¡Bienvenidos a COPPEL!</h2>
        <p>Tu tienda con todo lo que necesitás en un solo lugar.</p>
      </section>

      {/* Indumentaria */}
      <section style={{ marginBottom: "40px" }}>
        <h3>Indumentaria</h3>
        <div style={rowStyle}>
          <div style={cardStyle}>Remeras</div>
          <div style={cardStyle}>Pantalones</div>
          <div style={cardStyle}>Camperas</div>
        </div>
      </section>

      {/* Juguetería */}
      <section style={{ marginBottom: "40px" }}>
        <h3>Juguetería</h3>
        <div style={rowStyle}>
          <div style={cardStyle}>Peluches</div>
          <div style={cardStyle}>Bloques de encastre</div>
          <div style={cardStyle}>Juegos didácticos</div>
        </div>
      </section>

      {/* Electrodomésticos */}
      <section style={{ marginBottom: "40px" }}>
        <h3>Electrodomésticos</h3>
        <div style={rowStyle}>
          <div style={cardStyle}>Licuadora</div>
          <div style={cardStyle}>Microondas</div>
          <div style={cardStyle}>Heladera</div>
          <div style={cardStyle}>Lavarropas</div>
          <div style={cardStyle}>Televisor Smart</div>
        </div>
      </section>

      {/* Bebés */}
      <section style={{ marginBottom: "40px" }}>
        <h3>Productos para bebés</h3>
        <div style={rowStyle}>
          <div style={cardStyle}>Pañales</div>
          <div style={cardStyle}>Mamaderas</div>
          <div style={cardStyle}>Ropita</div>
          <div style={cardStyle}>Coches</div>
        </div>
      </section>

      {/* Ofertas */}
      <section
        style={{
          backgroundColor: "#0057B8",
          color: "white",
          padding: "30px",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h2>🔥 Ofertas especiales 🔥</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>Indumentaria: 20% OFF</li>
          <li>Juguetería: 10% OFF</li>
          <li>Electrodomésticos: 15% OFF</li>
        </ul>
      </section>

    </main>
  );
}

const rowStyle = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
};

const cardStyle = {
  backgroundColor: "#f5f5f5",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "140px",
  textAlign: "center",
};