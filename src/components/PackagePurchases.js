import "../styles/packagepurchases.css";

function PackagePurchases() {

  return (

    <div className="package-box">

      <div className="section-header">

        <h2>Package Purchases</h2>

        <button className="trend-btn">
          MONTH TREND
        </button>

      </div>

      <table>

        <thead>

          <tr>
            <th>Package</th>
            <th>Sold</th>
            <th>Revenue</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>
              <strong>Silver Plus</strong>
              <p>BASIC</p>
            </td>

            <td>1</td>

            <td>₹6,999</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default PackagePurchases;