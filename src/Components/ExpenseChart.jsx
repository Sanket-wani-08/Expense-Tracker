import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ expenses }) => {

  // Group by title
  const dataMap = {};

  expenses.forEach((item) => {
    if (dataMap[item.title]) {
      dataMap[item.title] += item.amount;
    } else {
      dataMap[item.title] = item.amount;
    }
  });

  const data = {
    labels: Object.keys(dataMap),
    datasets: [
      {
        label: 'Expenses',
        data: Object.values(dataMap),
        backgroundColor: [
          '#22c55e',
          '#3b82f6',
          '#f97316',
          '#ef4444',
          '#a855f7',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>📊 Expense Breakdown</h3>
      <Pie data={data} />
    </div>
  );
};

export default ExpenseChart;