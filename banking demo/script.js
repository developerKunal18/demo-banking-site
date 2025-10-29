let balance = 0;

// Elements
const balanceEl = document.getElementById('balance');
const depositInput = document.getElementById('depositAmount');
const withdrawInput = document.getElementById('withdrawAmount');

document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.textContent.toLowerCase();
    
    if(action.includes('create')){
      alert('Account created successfully! (Simulation)');
      balance = 0;
      balanceEl.textContent = balance;
    }

    if(action.includes('deposit')){
      const amount = parseFloat(depositInput.value);
      if(amount > 0){
        balance += amount;
        balanceEl.textContent = balance;
        depositInput.value = '';
        alert(`Deposited ${amount}`);
      } else {
        alert('Enter a valid deposit amount');
      }
    }

    if(action.includes('withdraw')){
      const amount = parseFloat(withdrawInput.value);
      if(amount > 0 && amount <= balance){
        balance -= amount;
        balanceEl.textContent = balance;
        withdrawInput.value = '';
        alert(`Withdrew ${amount}`);
      } else if(amount > balance){
        alert('Insufficient funds!');
      } else {
        alert('Enter a valid withdrawal amount');
      }
    }

    if(action.includes('check')){
      alert(`Current balance: ${balance}`);
    }
  });
});
