export default function Hero() {
  return (
    <section
      style={{
        background:
          "linear-gradient(135deg,#fff4f8,#ffe9ef)",
        padding: "120px 80px",
      }}
    >
      <h1
        style={{
          fontSize: 64,
          fontFamily: "Poppins",
          color: "#1f2937",
          marginBottom: 20,
        }}
      >
        Her An İçin
        <br />
        En Özel Hediyeler
      </h1>

      <p
        style={{
          fontSize: 22,
          color: "#666",
          maxWidth: 700,
        }}
      >
        Çiçek, Çelenk, Ferforje, Parfüm,
        Çikolata ve Premium Hediyeler
        aynı gün teslimat avantajıyla.
      </p>

      <button
        style={{
          marginTop: 40,
          padding: "18px 40px",
          border: "none",
          borderRadius: 14,
          background: "#E91E63",
          color: "white",
          fontSize: 18,
          cursor: "pointer",
        }}
      >
        Hemen Sipariş Ver
      </button>
    </section>
  );
}