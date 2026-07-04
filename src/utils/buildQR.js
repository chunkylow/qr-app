export function buildQR(transactions) {
  return transactions
    .map((t) => {
      return [
        t.transactionType,
        t.debitAccount,
        t.debitCurrency,
        t.creditAccount,
        t.creditCurrency,
        t.amount,
        t.customerReference,
      ].join("|");
    })
    .join("&&");
}
