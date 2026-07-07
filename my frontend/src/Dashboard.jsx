import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./Dashboard.css";
import API from "./api/axios";

function Dashboard() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    role: "",
  });

  const [dashboard, setDashboard] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      console.log("Token:", localStorage.getItem("token"));

      // ============================
      // Load Logged-in User
      // ============================
      try {
        const profileRes = await API.get("/profile");

        console.log("Profile Response:", profileRes.data);

        setUser(profileRes.data);

        localStorage.setItem(
          "currentUser",
          JSON.stringify(profileRes.data)
        );
      } catch (profileError) {
        console.log("Profile API Failed");

        const localUser = JSON.parse(
          localStorage.getItem("currentUser")
        );

        if (localUser) {
          setUser(localUser);
        }
      }

      // ============================
      // Load Dashboard Data
      // ============================
      const dashboardRes = await API.get("/dashboard");

      console.log("Dashboard Response:", dashboardRes.data);

      setDashboard(dashboardRes.data);

      setError("");
    } catch (err) {
      console.error(err);

      if (err.response) {
        setError(
          `Backend Error (${err.response.status}) : ${
            typeof err.response.data === "string"
              ? err.response.data
              : JSON.stringify(err.response.data)
          }`
        );
      } else if (err.request) {
        setError("Backend is running but no response received.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ color: "white", padding: 20 }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ color: "red", padding: 20 }}>
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="content">
        <Navbar />

        {/* User Information */}
        <div
          style={{
            marginBottom: "20px",
            background: "#1f2937",
            padding: "20px",
            borderRadius: "10px",
            color: "white",
          }}
        >
          <h2>
            Welcome,{" "}
            {user.fullName || user.name || user.username || "Admin"}
          </h2>

          <p>
            <strong>Email:</strong>{" "}
            {user.email || "Not Available"}
          </p>

          <p>
            <strong>Role:</strong>{" "}
            {user.role || "ADMIN"}
          </p>
        </div>

        {/* Top Cards */}
        <div className="cards">
          <div className="card">
            <h3>Assets</h3>
            <h1>{dashboard.assets ?? 0}</h1>
          </div>

          <div className="card">
            <h3>Uptime</h3>
            <h1>{dashboard.uptime ?? 0}%</h1>
          </div>

          <div className="card">
            <h3>Alerts</h3>
            <h1>{dashboard.alerts ?? 0}</h1>
          </div>
        </div>

        {/* Panels */}
        <div className="grid">
          <div className="panel">
            <h2>Infrastructure Health</h2>

            <p>Servers : {dashboard.servers ?? 0}</p>

            <p style={{ color: "#22c55e" }}>
              Healthy : {dashboard.healthy ?? 0}
            </p>

            <p style={{ color: "#facc15" }}>
              Warning : {dashboard.warning ?? 0}
            </p>

            <p style={{ color: "#ef4444" }}>
              Critical : {dashboard.critical ?? 0}
            </p>

            <br />

            <h3>Cloud</h3>

            {dashboard.cloud?.length ? (
              dashboard.cloud.map((cloud, index) => (
                <p key={index}>{cloud}</p>
              ))
            ) : (
              <p>No Cloud Information</p>
            )}
          </div>

          <div className="panel">
            <h2>System Usage</h2>

            {[
              { name: "CPU", value: dashboard.cpu ?? 0 },
              { name: "Memory", value: dashboard.memory ?? 0 },
              { name: "Disk", value: dashboard.disk ?? 0 },
              { name: "Network", value: dashboard.network ?? 0 },
            ].map((item) => (
              <div key={item.name}>
                <p>
                  {item.name}: {item.value}%
                </p>

                <div className="progress">
                  <div
                    style={{
                      width: `${item.value}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Alerts</h2>

            {dashboard.alertList?.length ? (
              dashboard.alertList.map((alert, index) => (
                <p key={index}>{alert}</p>
              ))
            ) : (
              <p>No Alerts</p>
            )}

            <button>Investigate</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;