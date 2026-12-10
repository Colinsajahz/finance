import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface BalanceCardProps {
  title: string;
  amount: string;
  percentage: string;
  positive: boolean;
}

export default function BalanceCard({
  title,
  amount,
  percentage,
  positive,
}: BalanceCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h2 className="text-2xl font-bold text-gray-800 mt-3">
        {amount}
      </h2>

      <div className="flex items-center gap-2 mt-4">

        {positive ? (
          <ArrowUpRight size={18} className="text-green-500" />
        ) : (
          <ArrowDownRight size={18} className="text-red-500" />
        )}

        <span
          className={`text-sm font-medium ${
            positive ? "text-green-500" : "text-red-500"
          }`}
        >
          {percentage}
        </span>

        <span className="text-gray-400 text-xs">
          vs last month
        </span>

      </div>

    </div>
  );
}