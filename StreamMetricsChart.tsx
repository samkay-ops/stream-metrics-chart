import React from 'react';
import { Line } from 'react-chartjs-2';
import { useMetricsHistory } from './hooks/useMetricsHistory';

export default function StreamMetricsChart() {
  const { data, loading, error } = useMetricsHistory(7);

  if (loading) return <div>Loading vested amount history...</div>;
  if (error) return <div>Error loading chart: {error.message}</div>;
  if (!data || data.length === 0) return <div>No data available</div>;

  const chartData = {
    labels: data.map((item: any) => item.date),
    datasets: [{
      label: 'Cumulative Vested Amount',
      data: data.map((item: any) => item.cumulativeVested),
      borderColor: '#3b82f6',
      tension: 0.4,
    }]
  };

  return (
    <div className="w-full h-96">
      <Line 
        data={chartData} 
        options={{
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { title: { display: true, text: 'Date' } },
            y: { title: { display: true, text: 'Cumulative Vested' } }
          }
        }} 
      />
    </div>
  );
}
