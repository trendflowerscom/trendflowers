import { categories } from "../../data/categories";

export default function Categories() {
  return (
    <section
      style={{
        maxWidth: 1200,
        margin: "60px auto",
        padding: "0 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: 34,
          marginBottom: 40,
        }}
      >
        Kategoriler
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 20,
        }}
      >
        {categories.map((category) => (
          <div
            key={category.id}
            style={{
              background: "#fff",
              borderRadius: 18,
              padding: 30,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,.06)",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 50 }}>{category.emoji}</div>

            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}