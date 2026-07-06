import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import { AuthContext } from "../../context/AuthContext";
import { getStats, getMessages } from "../../services/authService";

function AdminDashboard() {
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState([
    { label: "Total Exercises", value: "—", bg: "bg-primary", icon: "🏋️" },
    { label: "Registered Users", value: "—", bg: "bg-success", icon: "👥" },
    { label: "Workout Plans", value: "—", bg: "bg-warning", icon: "📋" },
    { label: "New Messages", value: "—", bg: "bg-danger", icon: "✉️" },
  ]);

  const [recentMessages, setRecentMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await getStats();
        if (response.data.success) {
          setStats([
            {
              label: "Total Exercises",
              value: response.data.exercises,
              bg: "bg-primary",
              icon: "🏋️",
            },
            {
              label: "Registered Users",
              value: response.data.users,
              bg: "bg-success",
              icon: "👥",
            },
            {
              label: "Workout Plans",
              value: response.data.plans,
              bg: "bg-warning",
              icon: "📋",
            },
            {
              label: "New Messages",
              value: response.data.messages,
              bg: "bg-danger",
              icon: "✉️",
            },
          ]);
        }
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    }

    async function fetchRecentMessages() {
      try {
        const response = await getMessages();
        if (response.data.success) {
          // messages.php already returns newest-first, just take the top 5
          setRecentMessages(response.data.messages.slice(0, 5));
        }
      } catch (error) {
        console.error("Failed to load recent messages:", error);
      } finally {
        setLoadingMessages(false);
      }
    }

    fetchStats();
    fetchRecentMessages();
  }, []);

  return (
    <AdminLayout>
      <h4 className="mb-1 fw-bold">Dashboard Overview</h4>
      <p className="text-muted mb-4">
        Welcome back, {user?.username || "Admin"}
      </p>

      <div className="row g-3 mb-4">
        {stats.map((stat, index) => (
          <div className="col-md-3" key={index}>
            <div className={`card text-white ${stat.bg} h-100`}>
              <div className="card-body">
                <h6 className="card-title">
                  {stat.icon} {stat.label}
                </h6>
                <h2 className="fw-bold">{stat.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <span className="fw-semibold">Recent Messages</span>
          <Link to="/admin/messages" className="small">
            View all →
          </Link>
        </div>
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {loadingMessages ? (
                <tr>
                  <td colSpan="5" className="text-center py-3">
                    Loading...
                  </td>
                </tr>
              ) : recentMessages.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No messages yet.
                  </td>
                </tr>
              ) : (
                recentMessages.map((msg, i) => (
                  <tr key={msg.id}>
                    <td>{i + 1}</td>
                    <td>{msg.name}</td>
                    <td>{msg.email}</td>
                    <td>
                      {msg.message.length > 40
                        ? msg.message.slice(0, 40) + "..."
                        : msg.message}
                    </td>
                    <td>{msg.created_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
