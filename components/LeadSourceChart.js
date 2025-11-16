// components/LeadSourceChart.js
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function LeadSourceChart({ chartData }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Lead Sources',
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
