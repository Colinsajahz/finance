
"use client";

import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

import {
  Plus,
  CreditCard,
  Lock,
  Unlock,
  Trash2,
  Wifi,
} from "lucide-react";

interface BankCard {
  id: number;
  name: string;
  number: string;
  expiry: string;
  type: string;
  frozen: boolean;
}

export default function Cards() {
  const [cards, setCards] = useState<BankCard[]>([
    {
      id: 1,
      name: "Colins Raymond",
      number: "4532  ****  ****  7821",
      expiry: "12/28",
      type: "VISA",
      frozen: false,
    },
    {
      id: 2,
      name: "Colins Raymond",
      number: "5391  ****  ****  4562",
      expiry: "08/27",
      type: "MASTERCARD",
      frozen: false,
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [newCard, setNewCard] = useState({
    name: "",
    number: "",
    expiry: "",
    type: "VISA",
  });

  const toggleFreeze = (id: number) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id
          ? { ...card, frozen: !card.frozen }
          : card
      )
    );
  };

  const deleteCard = (id: number) => {
    setCards((prev) =>
      prev.filter((card) => card.id !== id)
    );
  };

  const addCard = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const card: BankCard = {
      id: Date.now(),
      ...newCard,
      number: newCard.number,
      frozen: false,
    };

    setCards((prev) => [...prev, card]);

    setNewCard({
      name: "",
      number: "",
      expiry: "",
      type: "VISA",
    });

    setShowForm(false);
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

          {/* HEADER */}

          <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                My Cards
              </h1>

              <p className="text-gray-500 mt-1">
                Manage your debit and credit cards.
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
            >
              <Plus size={19} />
              Add New Card
            </button>

          </div>

          {/* ADD CARD FORM */}

          {showForm && (
            <form
              onSubmit={addCard}
              className="bg-white p-6 rounded-xl border mb-8"
            >

              <h2 className="font-bold text-gray-800 mb-5">
                Add New Card
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <input
                  required
                  placeholder="Cardholder Name"
                  value={newCard.name}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      name: e.target.value,
                    })
                  }
                  className="border p-3 rounded-lg outline-none text-gray-700"
                />

                <input
                  required
                  placeholder="Card Number"
                  value={newCard.number}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      number: e.target.value,
                    })
                  }
                  className="border p-3 rounded-lg outline-none text-gray-700"
                />

                <input
                  required
                  placeholder="Expiry Date (MM/YY)"
                  value={newCard.expiry}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      expiry: e.target.value,
                    })
                  }
                  className="border p-3 rounded-lg outline-none text-gray-700"
                />

                <select
                  value={newCard.type}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      type: e.target.value,
                    })
                  }
                  className="border p-3 rounded-lg outline-none text-gray-700"
                >
                  <option value="VISA">VISA</option>
                  <option value="MASTERCARD">MASTERCARD</option>
                </select>

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                  Save Card
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-100 text-gray-600 px-6 py-2 rounded-lg"
                >
                  Cancel
                </button>

              </div>

            </form>
          )}

          {/* CARD COLLECTION */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">

            {cards.map((card) => (

              <div key={card.id}>

                {/* BANK CARD DESIGN */}

                <div
                  className={`relative overflow-hidden rounded-2xl p-7 h-76 text-white shadow-lg ${
                    card.type === "VISA"
                      ? "bg-gradient-to-br from-blue-600 to-blue-900"
                      : "bg-gradient-to-br from-purple-600 to-purple-900"
                  }`}
                >

                  <div className="flex justify-between items-start">

                    <div>
                      <p className="text-white/70 text-sm">
                        AjahzBank
                      </p>

                      <p className="font-bold text-xl mt-1">
                        {card.type}
                      </p>
                    </div>

                    <Wifi size={28} />
                  </div>

                  <div className="mt-8">

                    <CreditCard size={30} className="mb-3" />

                    <p className="text-xl tracking-widest font-medium">
                      {card.number}
                    </p>

                  </div>

                  <div className="flex justify-between items-end mt-5">

                    <div>
                      <p className="text-xs text-white/60">
                        CARD HOLDER
                      </p>

                      <p className="text-sm uppercase font-medium">
                        {card.name}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-white/60">
                        EXPIRES
                      </p>

                      <p className="text-sm font-medium">
                        {card.expiry}
                      </p>
                    </div>

                  </div>

                  {card.frozen && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="flex items-center gap-2 bg-white text-gray-800 px-5 py-3 rounded-lg font-bold">
                        <Lock size={20} />
                        CARD FROZEN
                      </div>
                    </div>
                  )}

                </div>

                {/* CARD ACTIONS */}

                <div className="bg-white border rounded-xl p-5 mt-3 flex justify-between items-center">

                  <div>
                    <p className="font-semibold text-gray-800">
                      {card.type} Card
                    </p>

                    <p className="text-xs text-gray-400">
                      {card.number.slice(-4)}
                    </p>
                  </div>

                  <div className="flex gap-3">

                    <button
                      onClick={() => toggleFreeze(card.id)}
                      className="p-2 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-100"
                      title="Freeze or unfreeze card"
                    >
                      {card.frozen ? (
                        <Unlock size={19} />
                      ) : (
                        <Lock size={19} />
                      )}
                    </button>

                    <button
                      onClick={() => deleteCard(card.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                      title="Delete card"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {cards.length === 0 && (
            <div className="bg-white rounded-xl border p-10 text-center">
              <CreditCard
                size={40}
                className="mx-auto text-gray-300 mb-3"
              />

              <p className="text-gray-500">
                You haven't added any cards yet.
              </p>
            </div>
          )}

        </div>

      </div>

    </main>
    </DashboardLayout>
  );
}
