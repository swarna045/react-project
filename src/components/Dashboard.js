import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

import "../styles/dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="dashboard-body">

          <div className="cards-grid">

            <StatCard
              title="Total Customers"
              value="748"
              color="#2563eb"
            />

            <StatCard
              title="Active Accounts"
              value="730"
              color="#16a34a"
            />

            <StatCard
              title="Customers Active from 24 Hrs"
              value="0"
              color="#5f99f6"
            />

            <StatCard
              title="Period Revenue"
              value="₹6,999"
              color="#9333ea"
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;