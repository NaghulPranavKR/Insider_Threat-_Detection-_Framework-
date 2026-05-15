import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function RiskChart({ logs }) {
  // Count threats per type
  const threatCount = {};

  logs.forEach((log) => {
    const type = log.threat_category || "unknown";
    threatCount[type] = (threatCount[type] || 0) + 1;
  });

  const data = {
    labels: Object.keys(threatCount),
    datasets: [
      {
        label: "Threat Count",
        data: Object.values(threatCount),
      },
    ],
  };

  return <Bar data={data} />;
}