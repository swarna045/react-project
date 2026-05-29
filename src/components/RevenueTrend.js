import {
  Bar
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import "../styles/revenuetrend.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function RevenueTrend() {

  const data = {

    labels: [
      "2026-04-25",
      "2026-04-26",
      "2026-04-27",
      "2026-05-18"
    ],

    datasets: [

      {
        label: "Revenue",

        data: [7000, 90000, 0, 8000],

        backgroundColor: "#2f80ed",

        borderRadius: 4
      }

    ]
  };

  const options = {

    responsive: true,

    plugins: {

      legend: {
        display: false
      }
    }
  };

  return (

    <div className="revenue-container">

      <h2>
        Revenue Trend
      </h2>

      <div className="chart-box">

        <Bar
          data={data}
          options={options}
        />

      </div>

    </div>
  );
}

export default RevenueTrend;