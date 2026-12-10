"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", income: 400000, expenses: 200000 },
  { month: "Feb", income: 550000, expenses: 250000 },
  { month: "Mar", income: 450000, expenses: 300000 },
  { month: "Apr", income: 700000, expenses: 350000 },
  { month: "May", income: 600000, expenses: 280000 },
  { month: "Jun", income: 850000, expenses: 400000 },
];

export default function SpendingChart() {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">

      <h2 className="text-lg font-bold text-gray-800 mb-6">
        Financial Overview
      </h2>

      <div className="h-72">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="income"
              stroke="#2563eb"
              fill="#2563eb"
              fillOpacity={0.15}
            />

            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#9333ea"
              fill="#9333ea"
              fillOpacity={0.15}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      <div className="flex gap-6 mt-4 text-sm">

        <p className="text-blue-600">
          ● Income
        </p>

        <p className="text-purple-600">
          ● Expenses
        </p>

      </div>

    </div>
  );
}