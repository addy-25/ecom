import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const revenueData = [
  { day: "Mon", revenue: 92000 },
  { day: "Tue", revenue: 98000 },
  { day: "Wed", revenue: 105000 },
  { day: "Thu", revenue: 112000 },
  { day: "Fri", revenue: 124560 },
];

const priceData = [
  { time: "10AM", ours: 999, competitor: 1049 },
  { time: "12PM", ours: 999, competitor: 999 },
  { time: "2PM", ours: 1049, competitor: 999 },
  { time: "4PM", ours: 1049, competitor: 1099 },
];

export default function Dashboard() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f5f7",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      {/* KPI CARDS */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {[
          { title: "Revenue Today", value: "₹1,24,560", color: "#16a34a" },
          { title: "Active Recommendations", value: "12", color: "#2563eb" },
          { title: "High-Risk SKUs", value: "5", color: "#dc2626" },
          { title: "Avg Margin", value: "22.4%", color: "#ca8a04" },
        ].map((card) => (
          <div
            key={card.title}
            style={{
              background: "#fff",
              borderRadius: "14px",
              padding: "1.5rem",
              boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
            }}
          >
            <p style={{ color: "#6b7280", margin: 0 }}>{card.title}</p>
            <h2 style={{ margin: "0.5rem 0", color: "#111827" }}>
              {card.value}
            </h2>
            <span style={{ color: card.color, fontWeight: 600 }}>
              ● Live
            </span>
          </div>
        ))}
      </section>

      {/* VISUAL SECTION */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "1.5rem",
        }}
      >
        {/* Revenue Trend */}
        <div
          style={{
            background: "#fff",
            borderRadius: "14px",
            padding: "1.5rem",
            boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginBottom: "1rem",color:"black" }}>Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Price Comparison */}
        <div
          style={{
            background: "#fff",
            borderRadius: "14px",
            padding: "1.5rem",
            boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ color:"black" }}>Price vs Competitor</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={priceData}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="ours"
                stroke="#16a34a"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="competitor"
                stroke="#dc2626"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  );
}

