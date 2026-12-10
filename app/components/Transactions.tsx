const transactions = [
  {
    name: "Netflix Subscription",
    category: "Entertainment",
    date: "Dec 02, 2026",
    amount: "-₦15,000",
    status: "Completed",
  },
  {
    name: "Salary Payment",
    category: "Income",
    date: "Dec 01, 2026",
    amount: "+₦450,000",
    status: "Completed",
  },
  {
    name: "Amazon Shopping",
    category: "Shopping",
    date: "Nov 29, 2026",
    amount: "-₦45,000",
    status: "Pending",
  },
  {
    name: "Electricity Bill",
    category: "Utilities",
    date: "Nov 27, 2026",
    amount: "-₦25,000",
    status: "Completed",
  },
];

export default function Transactions() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-lg font-bold text-gray-800">
          Recent Transactions
        </h2>

        <button className="text-blue-600 text-sm font-medium">
          View All
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead>
            <tr className="text-gray-400 text-xs border-b">
              <th className="pb-4">NAME</th>
              <th className="pb-4">CATEGORY</th>
              <th className="pb-4">DATE</th>
              <th className="pb-4">AMOUNT</th>
              <th className="pb-4">STATUS</th>
            </tr>
          </thead>

          <tbody>

            {transactions.map((transaction, index) => (

              <tr
                key={index}
                className="border-b last:border-0 text-sm"
              >

                <td className="py-5 font-medium text-gray-800">
                  {transaction.name}
                </td>

                <td className="py-5 text-gray-500">
                  {transaction.category}
                </td>

                <td className="py-5 text-gray-500">
                  {transaction.date}
                </td>

                <td
                  className={`py-5 font-semibold ${
                    transaction.amount.startsWith("+")
                      ? "text-green-500"
                      : "text-gray-800"
                  }`}
                >
                  {transaction.amount}
                </td>

                <td className="py-5">

                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      transaction.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {transaction.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}