import {
  FaUserPlus,
  FaUsers,
  FaBuilding,
  FaFileAlt
} from "react-icons/fa";

import "../styles/quickactions.css";

function QuickActions() {

  return (

    <div className="quick-actions">

      <h2>
        Quick Actions
      </h2>

      <div className="actions-buttons">

        <button className="pink-btn">
          <FaUserPlus />
          Add Customer
        </button>

        <button>
          <FaUsers />
          Add Staff
        </button>

        <button>
          <FaBuilding />
          Add Branch
        </button>

        <button>
          <FaFileAlt />
          View Reports
        </button>

      </div>

    </div>
  );
}

export default QuickActions;