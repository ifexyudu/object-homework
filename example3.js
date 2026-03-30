let bank = { 
  accountHolder: "ifeanyi udu", 
  accountNumber: "3030490090", 
  balance: 100000, 
  transactions: [5000, -12000, 30000, -8500, 15000] 
};

console.log("Account Holder:", bank.accountHolder);

for (let i = 0; i < bank.transactions.length; i++) {
  bank.balance += bank.transactions[i];
}

console.log("Final Balance:", bank.balance);