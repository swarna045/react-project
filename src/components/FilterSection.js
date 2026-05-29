import "../styles/dashboard.css";

function FilterSection() {

  return (

    <div className="filters">

      <div className="filter-box">

        <label>Trend Period</label>

        <select>
          <option>Monthly</option>
          <option>Weekly</option>
          <option>Yearly</option>
        </select>

      </div>

      <div className="filter-box">

        <label>Dashboard Scope</label>

        <select>
          <option>Overall</option>
          <option>All Branches</option>
           <option>All Franchises</option>
          <option>Single Organization</option>
        </select>

      </div>

      <div className="filter-box">

        <label>Organization</label>

          <p>Select Organization</p>
    

      </div>

      <div className="filter-box">

        <label>Work Filter</label>

        <select>
          <option>Today</option>
          <option>Yesterday</option>
           <option>Custom Date</option>
          <option>Date Range</option>
        </select>

      </div>

    </div>
  );
}

export default FilterSection;