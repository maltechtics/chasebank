export const downloadReceipt = (transaction: any, userName: string, accountNumber: string) => {
  const receiptContent = `
CHASE BANK
Transaction Receipt
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: ${userName}
Account Number: ${accountNumber}
Transaction Date: ${new Date(transaction.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Transaction Type: ${transaction.type === 'deposit' ? 'DEPOSIT' : 'WITHDRAWAL'}
Description: ${transaction.description}
Amount: ${transaction.type === 'deposit' ? '+' : '-'}$${transaction.amount.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Thank you for banking with Chase Bank.

This is an electronically generated receipt.
For questions, please contact customer service.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;

  const blob = new Blob([receiptContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Chase_Receipt_${transaction.id}_${new Date(transaction.date).toISOString().split('T')[0]}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const downloadStatement = (transactions: any[], userName: string, accountNumber: string, balance: number) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let statementContent = `
CHASE BANK
Account Statement
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Account Holder: ${userName}
Account Number: ${accountNumber}
Statement Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
Current Balance: $${balance.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TRANSACTION HISTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`;

  sortedTransactions.forEach(transaction => {
    statementContent += `
Date: ${new Date(transaction.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
Type: ${transaction.type === 'deposit' ? 'DEPOSIT' : 'WITHDRAWAL'}
Description: ${transaction.description}
Amount: ${transaction.type === 'deposit' ? '+' : '-'}$${transaction.amount.toFixed(2)}
────────────────────────────────────
`;
  });

  const totalDeposits = sortedTransactions
    .filter(t => t.type === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalWithdrawals = sortedTransactions
    .filter(t => t.type === 'withdrawal')
    .reduce((sum, t) => sum + t.amount, 0);

  statementContent += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Total Deposits: +$${totalDeposits.toFixed(2)}
Total Withdrawals: -$${totalWithdrawals.toFixed(2)}
Current Balance: $${balance.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Thank you for banking with Chase Bank.

This is an electronically generated statement.
For questions, please contact customer service.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;

  const blob = new Blob([statementContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Chase_Statement_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
