import React from "react";
import { Bar } from "react-chartjs-2";
import LeadsChart from "./components/LeadsChart"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function App() {
  const data = {
    labels: ["Januaryryr", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Leads",
        data: [12, 19, 3, 5, 2],
        backgroundColor: "rgba(157, 198, 54, 1)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: { display: true, text: "Yearly Sales" },
    },
  };

  return (
    <>
    <div style={{ width: "600px", margin: "auto", paddingTop: "50px",paddingLeft:"200px" }}>
      <Bar data={data} options={options} />
    </div>
    <div style={{width:"400px",paddingLeft:"300px",paddingTop:"100px"}}>
     <LeadsChart/>
    </div>
   
    </>
    
  );
}
