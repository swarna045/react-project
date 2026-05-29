import "../styles/staffoverview.css";

import {User, 
  IdCard,
  Camera,
  FileText,
  CreditCard
} from "lucide-react";



function OverviewCard({ title, value, color, icon }) {
  return (
    <div 
      className="overviewcard"
      style={{ borderTop: `4px solid ${color}`,  color: color   }}
    >
        {icon}
      <h4>{title}</h4>
      <h1 style={{ color }}>{value}</h1>
    </div>
  );
}



function StaffOverview() {

  return (

    <div className="overview-container">

      {/* HEADER */}

      <div className="overview-header">

        <h2>
          Staff Work Overview - Today
        </h2>

        <p>
          23 May 2026 to 24 May 2026
        </p>

      </div>

      {/* TOP CARDS */}

      <div className="overview-cards">

        <OverviewCard
          title="Tracked Staff"
          value="14"
          color="#2563eb"
           icon={<User />}
        />

        <OverviewCard
          title="IDs Created"
          value="0"
          color="#16a34a"
          icon={<IdCard />}
        />

        <OverviewCard
          title="Photo Upload IDs"
          value="0"
          color="#f97316"
          icon={<Camera />}
        />

        <OverviewCard
          title="Aadhaar Upload IDs"
          value="0"
          color="#9333ea"
          icon={<CreditCard />}
        />

        <OverviewCard
          title="Divorce Docs"
          value="0"
          color="#262525"
          icon={<FileText />}
        />

        <OverviewCard
          title="Widowed Docs"
          value="0"
          color="#07a4ec"
          icon={<FileText />}
        />

      </div>

      {/* TABLE */}

      <div className="table-container">

        <table>

          <thead>

            <tr>
              <th>Staff</th>
              <th>Role</th>
              <th>Organization</th>
              <th>IDs Created</th>
              <th>Photo IDs</th>
              <th>Aadhaar IDs</th>
              <th>Divorce Docs</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Chandra</td>
              <td>BRANCH STAFF</td>
              <td>Vijayawada</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>

            <tr>
              <td>charandeep</td>
              <td>FRANCHISE MANAGER</td>
              <td>Rajahmundry</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>

            <tr>
              <td>Devi</td>
              <td>BRANCH MANAGER</td>
              <td>Guntur</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>

             <tr>
              <td>Hima</td>
              <td>BRANCH MANAGER</td>
              <td>Guntur</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>

 <tr>
              <td>Monica</td>
              <td>BRANCH MANAGER</td>
              <td>Guntur</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>


             <tr>
              <td>Rajendra</td>
              <td>BRANCH MANAGER</td>
              <td>Guntur</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>

             <tr>
              <td>Ravi</td>
              <td>BRANCH MANAGER</td>
              <td>Guntur</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>


          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StaffOverview;