import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard");
        setLoading(false);
      });
  }, []);

  // ✅ STATES FIRST (VERY IMPORTANT)
  if (loading) return <p style={{ padding: "20px" }}>Loading...</p>;
  if (error) return <p style={{ padding: "20px" }}>{error}</p>;
  if (!data) return <p style={{ padding: "20px" }}>No data available</p>;

  // ✅ SAFE CALCULATIONS
  const percentage = data?.usage
    ? (data.usage.dataUsed / data.usage.dataLimit) * 100
    : 0;

  // ✅ STYLES
  const containerStyle = {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial",
  };

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "20px",
  };

  return (
    <div style={containerStyle}>
      <h2>Welcome, {data?.user?.name || "User"} 👋</h2>

      {/* 📊 USAGE */}
      <div style={cardStyle}>
        <h3>📊 Data Usage</h3>

        {data?.usage ? (
          <>
            <p>
              {data.usage.dataUsed} / {data.usage.dataLimit} GB
            </p>

            {/* Progress Bar */}
            <div
              style={{
                background: "#eee",
                borderRadius: "10px",
                overflow: "hidden",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  width: `${percentage}%`,
                  background: "#4CAF50",
                  padding: "8px",
                  color: "#fff",
                }}
              >
                {percentage.toFixed(0)}%
              </div>
            </div>
          </>
        ) : (
          <p>No usage data</p>
        )}
      </div>

      {/* 🌐 PLAN */}
      <div style={cardStyle}>
        <h3>🌐 Plan</h3>
        <p>{data?.user?.plan || "No plan info"}</p>
      </div>

      {/* 💳 BILLING */}
      <div style={cardStyle}>
        <h3>💳 Billing</h3>

        {data?.billing ? (
          <>
            <p>GHS {data.billing.amount}</p>
            <p>Status: {data.billing.status}</p>
            <p>
              Due:{" "}
              {new Date(data.billing.dueDate).toDateString()}
            </p>
          </>
        ) : (
          <p>No billing info</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;