import { useEffect, useState } from "react";
import TransactionModal from "./components/TransactionModal";
import TransactionCard from "./components/TransactionCard";
import QRModal from "./components/QRModal";
import { buildQR } from "./utils/buildQR";

export default function App() {
  const [transactions, setTransactions] = useState([]);

  const [showTransactionModal, setShowTransactionModal] = useState(false);

  const [showQRModal, setShowQRModal] = useState(false);

  const [qrData, setQrData] = useState("");

  // Load from browser storage
  useEffect(() => {
    const saved = localStorage.getItem("transactions");

    if (saved) {
      setTransactions(JSON.parse(saved));
    }
  }, []);

  // Save automatically
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    if (transactions.length >= 5) {
      alert("Maximum of 5 transactions.");
      return;
    }

    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Delete all transactions?")) {
      setTransactions([]);
    }
  };

  const generateQR = () => {
    if (transactions.length === 0) {
      alert("No transactions.");
      return;
    }

    setQrData(buildQR(transactions));
    setShowQRModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-2">
          Transactions Cards
        </h1>

        <p className="text-center text-gray-500 mb-6">
          {transactions.length} / 5 Transactions
        </p>

        <button
          onClick={() => setShowTransactionModal(true)}
          disabled={transactions.length >= 5}
          className="w-full rounded-xl bg-blue-950 text-white p-4 font-bold disabled:bg-gray-400"
        >
          + Add Transaction
        </button>

        <div className="mt-6">
          {transactions.length === 0 && (
            <div className="bg-white rounded-xl p-6 text-center text-gray-500 shadow">
              No transactions yet.
            </div>
          )}

          {transactions.map((t) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={deleteTransaction}
            />
          ))}
        </div>

        {transactions.length > 0 && (
          <>
            <button
              onClick={generateQR}
              className="w-full mt-6 bg-blue-950 text-white rounded-xl p-4 font-bold"
            >
              Generate QR Code
            </button>

            <button
              onClick={clearAll}
              className="w-full mt-3 bg-gray-400 text-white rounded-xl p-4 font-bold"
            >
              Clear All
            </button>
          </>
        )}

        {showTransactionModal && (
          <TransactionModal
            onSave={addTransaction}
            onClose={() => setShowTransactionModal(false)}
          />
        )}

        {showQRModal && (
          <QRModal qrData={qrData} onClose={() => setShowQRModal(false)} />
        )}
      </div>
    </div>
  );
}
