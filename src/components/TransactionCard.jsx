export default function TransactionCard({ transaction, onDelete }) {
  const {
    id,
    transactionType,
    debitAccount,
    debitCurrency,
    creditAccount,
    creditCurrency,
    amount,
    customerReference,
  } = transaction;

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-4 border border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold">{transactionType}</h2>

        <button
          onClick={() => onDelete(id)}
          className="text-gray-400 font-semibold"
        >
          Delete
        </button>
      </div>

      {(transactionType === "Withdrawal" ||
        transactionType === "Funds Transfer") && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 uppercase">Debiting Account</p>

          <p className="font-medium">{debitAccount}</p>

          <p className="text-gray-600">{debitCurrency}</p>
        </div>
      )}

      {(transactionType === "Deposit" ||
        transactionType === "Funds Transfer") && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 uppercase">Crediting Account</p>

          <p className="font-medium">{creditAccount}</p>

          <p className="text-gray-600">{creditCurrency}</p>
        </div>
      )}

      <div className="mb-3">
        <p className="text-xs text-gray-500 uppercase">Amount</p>

        <p className="text-xl font-bold text-mauve-950">{amount}</p>
      </div>

      <div>
        <p className="text-xs text-gray-500 uppercase">Customer Reference</p>

        <p className="break-words">{customerReference || "-"}</p>
      </div>
    </div>
  );
}
