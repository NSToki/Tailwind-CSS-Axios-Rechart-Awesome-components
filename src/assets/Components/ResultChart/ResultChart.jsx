import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const studentMarks = [
  { id: 1, name: "Rahim", physics: 78, chemistry: 82, math: 91 },
  { id: 2, name: "Karim", physics: 65, chemistry: 70, math: 68 },
  { id: 3, name: "Sadia", physics: 88, chemistry: 85, math: 92 },
  { id: 4, name: "Nafis", physics: 59, chemistry: 62, math: 71 },
  { id: 5, name: "Mitu", physics: 91, chemistry: 89, math: 95 },
  { id: 6, name: "Rafi", physics: 74, chemistry: 77, math: 80 },
  { id: 7, name: "Anika", physics: 83, chemistry: 79, math: 85 },
  { id: 8, name: "Hasib", physics: 68, chemistry: 72, math: 74 },
  { id: 9, name: "Farhan", physics: 95, chemistry: 90, math: 98 },
  { id: 10, name: "Tamanna", physics: 61, chemistry: 65, math: 70 }
];

const ResultChart = () => {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <LineChart data={studentMarks}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="math" stroke="#8884d8" />
          <Line type="monotone" dataKey="physics" stroke="green" />
          <Line type="monotone" dataKey="chemistry" stroke="pink" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultChart;
