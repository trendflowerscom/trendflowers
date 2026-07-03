import {
  FaHeart,
  FaSearch,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

export default function Navbar() {
  return (
    <>
      <div
        style={{
          background: "#2E7D32",
          color: "white",
          textAlign: "center",
          padding: "10px",
          fontSize: 14,
        }}
      >
        🚚 İstanbul içi Aynı Gün Teslimat • Güvenli Ödeme • 7/24 Destek
      </div>

      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 60px",
          background: "white",
          boxShadow: "0 2px 10px rgba(0,0,0,.05)",
        }}
      >
        <h1
          style={{
            color: "#E91E63",
            fontFamily: "Poppins",
            fontSize: 34,
            margin: 0,
          }}
        >
          TrendFlowers
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: 450,
            background: "#f6f6f6",
            borderRadius: 40,
            padding: "12px 20px",
          }}
        >
          <FaSearch color="#999" />

          <input
            placeholder="Çiçek, Parfüm, Çelenk ara..."
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              marginLeft: 10,
              width: "100%",
              fontSize: 16,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: 25,
            color: "#E91E63",
            fontSize: 22,
          }}
        >
          <FaHeart />
          <FaShoppingCart />
          <FaUser />
        </div>
      </header>
    </>
  );
}