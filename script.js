//login button functionality
document.getElementById('loginButton').addEventListener('click', function(event) {
    event.preventDefault(); 
    const mobileNumber=01799838585;
    const pinNumber=1234;
    const mobileNumberValue=document.getElementById('mobile-number').value;
    const mobileConverted=parseInt(mobileNumberValue);
    const pinNumberValue=document.getElementById('pin-number').value;
    const pinConverted=parseInt(pinNumberValue);
    if(mobileConverted===mobileNumber && pinConverted===pinNumber){

        window.location.href='home.html';
    }
    else{
        alert('Invalid mobile number or pin. Please try again.');
    }
});