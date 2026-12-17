
"use client";

import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

import {
  Send,
  Wallet,
  ArrowUpRight,
  CheckCircle,
  Clock,
} from "lucide-react";

interface Payment {
  id: number;
  recipient: string;
  bank: string;
  account: string;
  amount: number;
  date: string;
  status: string;
}

export default function Payments() {
  const [recipient, setRecipient] = useState("");
  const [account, setAccount] = useState("");
  const [bank, setBank] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [showSuccess, setShowSuccess] = useState(false);

  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 1,
      recipient: "John Samuel",
      bank: "Access Bank",
      account: "0123456789",
      amount: 50000,
      date: "Dec 02, 2026",
      status: "Completed",
    },
    {
      id: 2,
      recipient: "David James",
      bank: "GTBank",
      account: "0987654321",
      amount: 25000,
      date: "Dec 01, 2026",
      status: "Completed",
    },
    {
      id: 3,
      recipient: "Sarah Williams",
      bank: "First Bank",
      account: "1234567890",
      amount: 15000,
      date: "Nov 28, 2026",
      status: "Pending",
    },
  ]);

  const handlePayment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newPayment: Payment = {
      id: Date.now(),
      recipient,
      bank,
      account,
      amount: Number(amount),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Completed",
    };

    setPayments((prev) => [newPayment, ...prev]);

    setShowSuccess(true);

    setRecipient("");
    setAccount("");
    setBank("");
    setAmount("");
    setDescription("");
  };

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
              Payments
            </h1>

            <p className="text-gray-500 mt-1">
              Send money and manage your payments.
            </p>

          </div>

          {/* BALANCE CARD */}

          <div className="bg-blue-600 rounded-xl p-7 text-white mb-8">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-blue-100 text-sm">
                  Available Balance
                </p>

                <h2 className="text-3xl font-bold mt-3">
                  ₦2,450,000.00
                </h2>

                <p className="text-blue-100 text-xs mt-3">
                  Your available account balance
                </p>
              </div>

              <div className="bg-white/20 p-4 rounded-xl">
                <Wallet size={35} />
              </div>

            </div>

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

            {/* PAYMENT FORM */}

            <div className="xl:col-span-2 bg-white rounded-xl border p-7 shadow-sm">

              <h2 className="text-lg font-bold text-gray-800 mb-6">
                Send Money
              </h2>

              {showSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-6 flex items-center gap-3">

                  <CheckCircle size={22} />

                  <div>
                    <p className="font-semibold">
                      Transfer Successful!
                    </p>

                    <p className="text-sm">
                      Your demo transaction has been recorded.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowSuccess(false)}
                    className="ml-auto text-green-700"
                  >
                    ×
                  </button>

                </div>
              )}

              <form onSubmit={handlePayment} className="space-y-5">

                {/* RECIPIENT */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Name
                  </label>

                  <input
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Enter recipient name"
                    className="w-full border rounded-lg p-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* ACCOUNT NUMBER */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Number
                  </label>

                  <input
                    required
                    minLength={10}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    placeholder="Enter 10-digit account number"
                    className="w-full border rounded-lg p-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* BANK */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Bank
                  </label>

                  <select
                    required
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a bank</option>
                    <option value="Access Bank">Access Bank</option>
                    <option value="GTBank">GTBank</option>
                    <option value="First Bank">First Bank</option>
                    <option value="UBA">UBA</option>
                    <option value="Zenith Bank">Zenith Bank</option>
                    <option value="Fidelity Bank">Fidelity Bank</option>
                    <option value="FCMB">FCMB</option>
                    <option value="Polaris Bank">Polaris Bank</option>
                    <option value="Eco Bank">Eco Bank</option>
                    <option value="Opay">Opay</option>
                    <option value="Stanbic IBTC">Stanbic IBTC</option>
                    <option value="Stanbic IBTC">Stanbic IBTC</option>
                    <option value="Stanbic IBTC">Stanbic IBTC</option>
                    <option value="Stanbic IBTC">Stanbic IBTC</option>
                    <option value="Stanbic IBTC">Stanbic IBTC</option>
                  </select>
                </div>

                {/* AMOUNT */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transfer Amount
                  </label>

                  <div className="flex items-center border rounded-lg px-3">
                    <span className="text-gray-500 font-semibold">
                      ₦
                    </span>

                    <input
                      required
                      type="number"
                      min="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full p-3 outline-none text-gray-700"
                    />
                  </div>
                </div>

                {/* DESCRIPTION */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Description
                  </label>

                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What's this payment for?"
                    rows={3}
                    className="w-full border rounded-lg p-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg flex items-center justify-center gap-2 font-semibold"
                >
                  <Send size={18} />
                  Transfer Money
                </button>

              </form>

            </div>

            {/* PAYMENT SUMMARY */}

            <div className="space-y-6">

              <div className="bg-white rounded-xl border p-6">

                <h2 className="font-bold text-gray-800 mb-5">
                  Transfer Summary
                </h2>

                <div className="space-y-4 text-sm">

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Transfer Type
                    </span>

                    <span className="font-medium text-gray-800">
                      Bank Transfer
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Transfer Fee
                    </span>

                    <span className="font-medium text-gray-800">
                      ₦0.00
                    </span>
                  </div>

                  <div className="flex justify-between border-t pt-4">
                    <span className="text-gray-500">
                      Total Amount
                    </span>

                    <span className="font-bold text-blue-600">
                      ₦{Number(amount || 0).toLocaleString("en-NG")}
                    </span>
                  </div>

                </div>

              </div>

              <div className="bg-white rounded-xl border p-6">

                <h2 className="font-bold text-gray-800 mb-4">
                  Security Information
                </h2>

                <p className="text-sm text-gray-500 leading-6">
                  Always verify recipient account information before
                  making a transfer. Never share your password,
                  PIN or OTP with anyone.
                </p>

              </div>

            </div>

          </div>

          {/* RECENT PAYMENTS */}

          <div className="bg-white rounded-xl border p-6 shadow-sm mt-8">

            <h2 className="text-lg font-bold text-gray-800 mb-6">
              Recent Payments
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="text-gray-400 text-xs border-b">
                    <th className="pb-4">RECIPIENT</th>
                    <th className="pb-4">BANK</th>
                    <th className="pb-4">ACCOUNT</th>
                    <th className="pb-4">DATE</th>
                    <th className="pb-4">AMOUNT</th>
                    <th className="pb-4">STATUS</th>
                  </tr>
                </thead>

                <tbody>

                  {payments.map((payment) => (

                    <tr
                      key={payment.id}
                      className="border-b last:border-0 text-sm"
                    >

                      <td className="py-5 font-medium text-gray-800">
                        {payment.recipient}
                      </td>

                      <td className="py-5 text-gray-500">
                        {payment.bank}
                      </td>

                      <td className="py-5 text-gray-500">
                        {payment.account}
                      </td>

                      <td className="py-5 text-gray-500">
                        {payment.date}
                      </td>

                      <td className="py-5 font-semibold text-gray-800">
                        ₦{payment.amount.toLocaleString("en-NG")}
                      </td>

                      <td className="py-5">

                        <span className={`px-3 py-1 rounded-full text-xs ${
                          payment.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : "bg-yellow-100 text-yellow-600"
                        }`}>
                          {payment.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </main>
    </DashboardLayout>
  );
}
