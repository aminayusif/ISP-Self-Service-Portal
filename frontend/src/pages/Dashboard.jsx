import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setData(res.data))
      .catch(() => alert("Error fetching dashboard"));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto"  }}>
      <h2>Welcome, {data.user.name}</h2>

      <div style={{
  border: "1px solid #eee",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "10px"
}}>
        <h3>Data Usage</h3>
        <p>{data.usage.dataUsed} / {data.usage.dataLimit} GB</p>
      </div>

      <div style={{
  border: "1px solid #eee",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "10px"
}}>
        <h3>Plan</h3>
        <p>{data.user.plan}</p>
      </div>

      <div style={{
  border: "1px solid #eee",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "10px"
}}>
        <h3>Billing</h3>
        <p>GHS {data.billing.amount}</p>
        <p>Status: {data.billing.status}</p>
      </div>
    </div>
  );
}

export default Dashboard;