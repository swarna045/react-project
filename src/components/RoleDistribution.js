import "../styles/role.css";

function RoleDistribution() {

  const roles = [

    ["ADMIN", 3],
    ["BRANCH MANAGER", 3],
    ["BRANCH STAFF", 3],
    ["FRANCHISE MANAGER", 2],
    ["FRANCHISE STAFF", 1],
    ["SUPER ADMIN", 1],
    ["HQ MANAGER", 1]

  ];

  return (

    <div className="role-box">

      <h2>Role Distribution</h2>

      <table>

        <thead>

          <tr>
            <th>Role</th>
            <th>Count</th>
          </tr>

        </thead>

        <tbody>

          {roles.map((role, index) => (

            <tr key={index}>

              <td>
                <span className="role-tag">
                  {role[0]}
                </span>
              </td>

              <td>{role[1]}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default RoleDistribution;