import { useState } from "react";

export default function TransactionModal({ onClose, onSave }) {
  const [transactionType, setTransactionType] = useState("Funds Transfer");

  const [debitAccount, setDebitAccount] = useState("");
  const [debitCurrency, setDebitCurrency] = useState("SGD");

  const [creditAccount, setCreditAccount] = useState("");
  const [creditCurrency, setCreditCurrency] = useState("SGD");

  const [amount, setAmount] = useState("");
  const [customerReference, setCustomerReference] = useState("");

  const saveTransaction = () => {
    if (!amount.trim()) {
      alert("Amount is required.");
      return;
    }

    if (
      (transactionType === "Withdrawal" ||
        transactionType === "Funds Transfer") &&
      debitAccount.trim() === ""
    ) {
      alert("Please enter a debiting account.");
      return;
    }

    if (
      (transactionType === "Deposit" || transactionType === "Funds Transfer") &&
      creditAccount.trim() === ""
    ) {
      alert("Please enter a crediting account.");
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      transactionType,
      debitAccount,
      debitCurrency,
      creditAccount,
      creditCurrency,
      amount,
      customerReference,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-6">
        <h2 className="text-2xl font-bold mb-5">Add Transaction</h2>

        <label className="font-medium">Transaction Type</label>

        <select
          className="w-full border rounded-lg p-3 mb-4"
          value={transactionType}
          onChange={(e) => setTransactionType(e.target.value)}
        >
          <option>Funds Transfer</option>
          <option>Withdrawal</option>
          <option>Deposit</option>
        </select>

        {(transactionType === "Withdrawal" ||
          transactionType === "Funds Transfer") && (
          <>
            <label className="font-medium">Debiting Account</label>

            <input
              className="w-full border rounded-lg p-3 mb-3"
              placeholder="Account Number"
              value={debitAccount}
              onChange={(e) => setDebitAccount(e.target.value)}
            />

            <label className="font-medium">Debit Currency</label>

            <select
              className="w-full border rounded-lg p-3 mb-4"
              value={debitCurrency}
              onChange={(e) => setDebitCurrency(e.target.value)}
            >
              <option>SGD</option>
              <option>USD</option>
              <option>EUR</option>
              <option>JPY</option>
            </select>
          </>
        )}

        {(transactionType === "Deposit" ||
          transactionType === "Funds Transfer") && (
          <>
            <label className="font-medium">Crediting Account</label>

            <input
              className="w-full border rounded-lg p-3 mb-3"
              placeholder="Account Number"
              value={creditAccount}
              onChange={(e) => setCreditAccount(e.target.value)}
            />

            <label className="font-medium">Credit Currency</label>

            <select
              className="w-full border rounded-lg p-3 mb-4"
              value={creditCurrency}
              onChange={(e) => setCreditCurrency(e.target.value)}
            >
              <option>SGD</option>
              <option>USD</option>
              <option>EUR</option>
              <option>JPY</option>
            </select>
          </>
        )}

        <label className="font-medium">Amount</label>

        <input
          className="w-full border rounded-lg p-3 mb-4"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label className="font-medium">Customer Reference</label>

        <input
          className="w-full border rounded-lg p-3 mb-6"
          placeholder="Reference"
          value={customerReference}
          onChange={(e) => setCustomerReference(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 rounded-lg p-3 font-semibold"
          >
            Cancel
          </button>

          <button
            onClick={saveTransaction}
            className="flex-1 bg-blue-950 text-white rounded-lg p-3 font-semibold"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
