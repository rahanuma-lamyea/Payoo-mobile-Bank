const validPin='1234';
const transactionHistory=[];
function getinputvaluenumber(id){
    const inputValue=parseInt(document.getElementById(id).value);
    return inputValue;
}
function getinputvalue(id){
    const inputValue=document.getElementById(id).value;
    return inputValue;
}

function getinputtext(id){
    const inputText=parseInt(document.getElementById(id).innerText);
    return inputText;
}
document.getElementById('log-out-btn').addEventListener('click', function() {
    window.location.href='index.html';
});
document.getElementById('add-money-submit').addEventListener('click', function(e) {
     e.preventDefault();
     const bank=getinputvalue('bank-select');
     const accountNumber=getinputvalue('account-number');
    const amountToAdd=getinputvaluenumber('amountToAdd');
    const pinNumber=getinputvalue('pin-number');
    const availableBalance=getinputtext('available-balance');
    if(accountNumber.length<11){
        alert('Please enter a valid account number.');
        return;
    }
    if(pinNumber!==validPin){
        alert('Invalid pin. Please try again.');
        return;
    }
    if(amountToAdd<=0){
        alert('Please enter a valid amount to add.');
        return;
    }
    else{
        alert('Money added successfully!');
        
    }
    const totalBalance=availableBalance+amountToAdd;
    document.getElementById('available-balance').innerText=totalBalance;
    const data={
        name:"Add Money",
        date:new Date().toLocaleTimeString(),
    }
    transactionHistory.push(data);
})
document.getElementById('pay-bill-submit').addEventListener('click', function(e) {
     e.preventDefault();
     const bank=getinputvalue('pay-bank-select');
     const accountNumber=getinputvalue('biller-account-number');
    const amountToAdd=getinputvaluenumber('biller-amountToPay');
    const pinNumber=getinputvalue('biller-pin');
    const availableBalance=getinputtext('available-balance');
    if(accountNumber.length<11){
        alert('Please enter a valid account number.');
        return;
    }
    if(pinNumber!==validPin){
        alert('Invalid pin. Please try again.');
        return;
    }
    if(amountToAdd<=0){
        alert('Please enter a valid amount to pay.');
        return;
    }
    else{
        alert('Bill paid successfully!');
        
    }
    const totalBalance=availableBalance-amountToAdd;
    document.getElementById('available-balance').innerText=totalBalance;
    const data={
        name:"Pay Bill",
        date:new Date().toLocaleTimeString(),
    }
    transactionHistory.push(data);
})


document.getElementById('withdraw-btn').addEventListener('click', function(e){
 e.preventDefault();
 const amount=getinputvaluenumber('withdraw-amount');
 const pinNumber=getinputvalue('withdraw-pin');
 const availableBalance=getinputtext('available-balance');
 if(pinNumber!==validPin){
     alert('Invalid pin. Please try again.');
     return;
 }
 if(amount > availableBalance || amount <= 0){
     alert('Insufficient balance.');
     return;
 }
 else{
        alert('Money withdrawn successfully!');
 }
 const totalBalance=availableBalance-amount;
 document.getElementById('available-balance').innerText=totalBalance;
 const data={
        name:"Withdraw",
        date:new Date().toLocaleTimeString(),
    }
    transactionHistory.push(data);

});
document.getElementById('transfer-submit').addEventListener('click', function(e){
 e.preventDefault();
 const id=getinputvalue('transfer-id');
 const amount=getinputvaluenumber('transfer-amount');
 const pinNumber=getinputvalue('transfer-pin');
 const availableBalance=getinputtext('available-balance');
 if(pinNumber!==validPin){
     alert('Invalid pin. Please try again.');
     return;
 }
 if(id.length<11){
    alert('Please enter a valid account number.');
    return;

 }
 if(amount > availableBalance || amount <= 0){
     alert('Insufficient balance.');
     return;
 }
 else{
        alert('Money transferred successfully!');
 }
 const totalBalance=availableBalance-amount;
 document.getElementById('available-balance').innerText=totalBalance;
 const data={
        name:"Transfer",

        date:new Date().toLocaleTimeString(),
    }
    transactionHistory.push(data);

});
document.getElementById('get-bonus-submit').addEventListener('click', function(e){
    e.preventDefault();
    const availableBalance=getinputtext('available-balance');
    const bonusAmount=100; 
    // Example bonus amount
    const pinNumber=getinputvalue('bonus-pin');
    if(pinNumber.trim() === ''){
        alert('Please enter a valid bonus cupon.');
        return;
    }
    else{
        alert('Bonus added successfully!');
    }
    const totalBalance=availableBalance+bonusAmount;
    document.getElementById('available-balance').innerText=totalBalance;
    const data={
        name:"Get Bonus",
        date:new Date().toLocaleTimeString(),
    }
    transactionHistory.push(data);
    
});

// active menu helper
document.addEventListener('DOMContentLoaded', function(){
    // ensure all buttons have form-btn class for highlight handling
    const menuIds = ['add-money-menu','cash-out-btn','transfer-btn','get-bonus-btn','pay-bill-btn','transaction-btn'];
    menuIds.forEach(id=>{ const el = document.getElementById(id); if(el) el.classList.add('form-btn'); });
});

function setActiveMenu(menuId){
    const formButtons=document.getElementsByClassName('form-btn');
    for(const button of formButtons){
       button.classList.remove('border-[#0874F2]', 'bg-[#0874f2d]');
       button.classList.add("border-gray-300");
    }
    document.getElementById(menuId).classList.remove("border-gray-300");
    document.getElementById(menuId).classList.add('border-[#0874F2]', 'bg-[#0874f2d]');
}
document.getElementById('transaction-btn').addEventListener('click', function() {
    const transactionList=document.getElementById('transaction-container');
    transactionList.innerText=''; // Clear previous transactions
    for(const transaction of transactionHistory){
        const div=document.createElement('div');
        div.innerHTML=`
        <div class="p-3 bg-white rounded-xl flex justify-between items-center mb-5">
        <div class="flex items-center">
          <div class="p-3 rounded-full bg-[#f4f5f7]">
            <img src="wallet1.png" alt="">
          </div>
          <div class="ml-3">
            <h1>${transaction.name}</h1>
            <p>${transaction.date}</p>
          </div>
        </div>
        <i class="fa-solid fa-ellipsis"></i>
      </div>
        `
        transactionList.appendChild(div);
    }

});

//toggling features
function showForm(formId){
    const forms=document.getElementsByClassName('form');
    for(const form of forms){
     form.style.display='none';
    }

    document.getElementById(formId).style.display = 'block';
}

document.getElementById('add-money-menu').addEventListener('click', function() {
   showForm('add-money-parent');
   setActiveMenu('add-money-menu');
});

document.getElementById('cash-out-btn').addEventListener('click', function() {
    showForm('cash-out-parent');
    setActiveMenu('cash-out-btn');
});

document.getElementById('transfer-btn').addEventListener('click', function() {
    showForm('transfer-money-parent');
    setActiveMenu('transfer-btn');
});

document.getElementById('get-bonus-btn').addEventListener('click', function() {
    showForm('get-bonus-parent');
    setActiveMenu('get-bonus-btn');
});
document.getElementById('pay-bill-btn').addEventListener('click', function() {
    showForm('pay-bill-parent');
    setActiveMenu('pay-bill-btn');
});
document.getElementById('transaction-btn').addEventListener('click', function() {
    showForm('transaction-parent');
    setActiveMenu('transaction-btn');
});