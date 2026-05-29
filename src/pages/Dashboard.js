import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import FilterSection from "../components/FilterSection";
import StaffOverview from "../components/StaffOverview";
import QuickActions from "../components/QuickActions";
import RevenueTrend from "../components/RevenueTrend";
import PackagePurchases from "../components/PackagePurchases";
import RoleDistribution from "../components/RoleDistribution";
import OrganizationPerformance from "../components/OrganizationPerformance";
import RecentActivities from "../components/RecentActivities";
import PendingTasks from "../components/PendingTasks";

import {User, 
  
  Users2,
  Clock,
  ShoppingBag,
  Building,
  Store,
  Calendar,
  BellIcon,SplitIcon
} from "lucide-react";



import "../styles/dashboard.css";


function Dashboard() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="dashboard-body">

<FilterSection />

          <div className="cards-grid">

            <StatCard
              title="Total Customers"
              value="748"
              color="#407af7"
               icon={<User />}
            />

            <StatCard
              title="Active Accounts"
              value="730"
              color="#1cc359"
               icon={<Users2 />}
            />

 <StatCard
              title="Customers Active From 24 Hrs"
              value="0"
              color="#0fc9d6"
               icon={<Clock />}
            />

            <StatCard
              title="Revenue"
              value="₹6,999"
              color="#9333ea"
            />


<StatCard
              title="Package Sales"
              value="1"
              color="#fa7b04"
               icon={<ShoppingBag />}
            />

            <StatCard
              title="Total Staff"
              value="14"
              color="#0fc9d6"
              icon={<Users2 />}
            />

 <StatCard
              title="HQ"
              value="1"
              color="#505252e3"
              icon={<Building />}
            />

            <StatCard
              title="Branches"
              value="₹5"
              color="#4c46f0"
              icon={<Store />}
            />



<StatCard
              title="Franchises"
              value="2"
              color="#be1000"
              icon={<SplitIcon />}
            />

            <StatCard
              title="Payment Alerts Today"
              value="0"
              color="#950303"
              icon={<BellIcon />}
            />

 <StatCard
              title="Willing To Pay This Week"
              value="0"
              color="#300adce3"
               icon={<Calendar />}
            />

            <StatCard
              title="Overdue Payment Follow-ups"
              value="19"
              color="#ef6211"
              icon={<Clock />}
            />


          </div>

<StaffOverview />
<QuickActions />
<RevenueTrend />
<div className="two-column-grid">

  <PackagePurchases />

  <RoleDistribution />

</div>

<OrganizationPerformance />

<div className="two-column-grid">

  <RecentActivities />

  <PendingTasks />

</div>

<div className="footer-box">

  <p>
    © 2026 Vivahavedika matrimony.
    Made with love ❤️ for bringing people together.
  </p>

  <div className="footer-links">

    <span>Privacy Policy</span>

    <span>Terms of Service</span>

    <span>Support</span>

  </div>

</div>

</div>

      </div>

    </div>
  );
}

export default Dashboard;