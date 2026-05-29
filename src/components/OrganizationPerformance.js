import "../styles/organization.css";

function OrganizationPerformance() {

  const data = [

    ["Tirupati",0,0,0,0,"₹0"],
    ["Guntur",146,144,3,0,"₹0"],
    ["Hyderabad",0,0,0,0,"₹0"],
    ["Ongole",0,0,0,0,"₹0"],
    ["Vijayawada",448,448,3,0,"₹0"],
    ["Rajahmundry",1,0,1,0,"₹0"]

  ];

  return (

    <div className="organization-box">

      <h2>
        Organization Performance
      </h2>

      <table>

        <thead>

          <tr>
            <th>Organization</th>
            <th>Customers</th>
            <th>Active</th>
            <th>Staff</th>
            <th>Sales</th>
            <th>Revenue</th>
          </tr>

        </thead>

        <tbody>

          {data.map((item, index) => (

            <tr key={index}>

              <td>{item[0]}</td>
              <td>{item[1]}</td>
              <td>{item[2]}</td>
              <td>{item[3]}</td>
              <td>{item[4]}</td>
              <td>{item[5]}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default OrganizationPerformance;