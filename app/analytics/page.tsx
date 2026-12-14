
"use client";

import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", income: 450000, expenses: 220000 },
  { month: "Feb", income: 520000, expenses: 280000 },
  { month: "Mar", income: 480000, expenses: 250000 },
  { month: "Apr", income: 650000, expenses: 310000 },
  { month: "May", income: 580000, expenses: 290000 },
  { month: "Jun", income: 750000, expenses: 350000 },
];

const spendingData = [
  { name: "Shopping", value: 120000 },
  { name: "Food", value: 85000 },
  { name: "Bills", value: 65000 },
  { name: "Transport", value: 45000 },
  { name: "Entertainment", value: 35000 },
];

const savingsData = [
  { month: "Jan", savings: 300000 },
  { month: "Feb", savings: 380000 },
  { month: "Mar", savings: 420000 },
  { month: "Apr", savings: 550000 },
  { month: "May", savings: 680000 },
  { month: "Jun", savings: 820000 },
];

const COLORS = [
  "#2563eb",
  "#9333ea",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("Monthly");

  const statistics = [
    {
      title: "Total Income",
      amount: "₦3,430,000",
      change: "+12.5%",
      icon: TrendingUp,
      color: "text-green-500",
      bg: "bg-green-100",
    },
    {
      title: "Total Expenses",
      amount: "₦1,700,000",
      change: "-4.5%",
      icon: TrendingDown,
      color: "text-red-500",
      bg: "bg-red-100",
    },
    {
      title: "Total Savings",
      amount: "₦820,000",
      change: "+15.8%",
      icon: PiggyBank,
      color: "text-blue-500",
      bg: "bg-blue-100",
    },
    {
      title: "Savings Rate",
      amount: "50.4%",
      change: "+8.2%",
      icon: Wallet,
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
  ];

  return (
    <DashboardLayout>
    <main className="flex min-h-screen bg-gray-50">
  <div className="hidden md:block">
    {/* <Sidebar /> */}
  </div>

  <div className="flex-1 min-w-0">
    {/* <Navbar /> */}

        <div className="p-4 sm:p-6 lg:p-8">

          {/* Page Heading */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Financial Analytics
              </h1>

              <p className="text-gray-500 mt-1">
                Monitor your financial performance and spending habits.
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="border border-gray-200 bg-white rounded-lg px-4 py-3 outline-none text-gray-700"
            >
              <option>Monthly</option>
              <option>Weekly</option>
              <option>Yearly</option>
            </select>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex justify-between items-center mb-5">
                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>

                    <div className={`${item.bg} p-3 rounded-lg`}>
                      <Icon className={item.color} size={21} />
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-800">
                    {item.amount}
                  </h2>

                  <p className="text-sm text-gray-500 mt-3">
                    <span className={item.color}>
                      {item.change}
                    </span>{" "}
                    compared to last period
                  </p>
                </div>
              );
            })}
          </div>

          {/* Income vs Expenses */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800">
                Income vs Expenses
              </h2>

              <p className="text-sm text-gray-500">
                Compare your monthly income and expenses.
              </p>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis dataKey="month" />

                  <YAxis
                    tickFormatter={(value) =>
                      `₦${value / 1000}k`
                    }
                  />

                  <Tooltip
                    formatter={(value) =>
                      `₦${Number(value).toLocaleString()}`
                    }
                  />

                  <Legend />

                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="#2563eb"
                    radius={[5, 5, 0, 0]}
                  />

                  <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill="#9333ea"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Spending and Savings */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

            {/* Spending Breakdown */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">
                Spending Breakdown
              </h2>

              <p className="text-sm text-gray-500 mb-5">
                See where your money goes.
              </p>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={spendingData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {spendingData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) =>
                        `₦${Number(value).toLocaleString()}`
                      }
                    />

                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Savings Growth */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">
                Savings Growth
              </h2>

              <p className="text-sm text-gray-500 mb-5">
                Track how your savings increase over time.
              </p>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={savingsData}>
                    <defs>
                      <linearGradient
                        id="savingsGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#2563eb"
                          stopOpacity={0.3}
                        />

                        <stop
                          offset="95%"
                          stopColor="#2563eb"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis dataKey="month" />

                    <YAxis
                      tickFormatter={(value) =>
                        `₦${value / 1000}k`
                      }
                    />

                    <Tooltip
                      formatter={(value) =>
                        `₦${Number(value).toLocaleString()}`
                      }
                    />

                    <Area
                      type="monotone"
                      dataKey="savings"
                      name="Savings"
                      stroke="#2563eb"
                      strokeWidth={3}
                      fill="url(#savingsGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
    </DashboardLayout>
  );
}
