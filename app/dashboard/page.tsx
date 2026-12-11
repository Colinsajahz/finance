import DashboardLayout from "../components/DashboardLayout";
import BalanceCard from "../components/BalanceCard";
import Transactions from "../components/Transactions";
import SpendingChart from "../components/SpendingChart";

export default function Dashboard() {
  return (
    <DashboardLayout>
    <main className="flex min-h-screen bg-gray-50">
  <div className="hidden md:block">
    {/* <Sidebar /> */}
  </div>

  <div className="flex-1 min-w-0">
    {/* <Navbar /> */}

        <div className="p-4 sm:p-6 lg:p-8">

          {/* PAGE HEADER */}

          <div className="mb-8">

            <h1 className="text-2xl font-bold text-gray-800">
              Dashboard Overview
            </h1>

            <p className="text-gray-500 mt-1">
              Welcome back! Here's your financial overview.
            </p>

          </div>

          {/* BALANCE CARDS */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <BalanceCard
              title="Total Balance"
              amount="₦2,450,000"
              percentage="+12.5%"
              positive={true}
            />

            <BalanceCard
              title="Total Income"
              amount="₦850,000"
              percentage="+8.2%"
              positive={true}
            />

            <BalanceCard
              title="Total Expenses"
              amount="₦320,000"
              percentage="-4.5%"
              positive={false}
            />

            <BalanceCard
              title="Total Savings"
              amount="₦1,200,000"
              percentage="+15.8%"
              positive={true}
            />

          </div>

          {/* CHART */}

          <div className="mt-8">
            <SpendingChart />
          </div>

          {/* TRANSACTIONS */}

          <div className="mt-8">
            <Transactions />
          </div>

        </div>

      </div>

    </main>
    </DashboardLayout>
  );
}