function register()
        {
            window.location="register.html"
        }
function registerUser()
{
const username=document.getElementById('username').value;
const accountno=document.getElementById('accountno').value;
const password=document.getElementById('password').value;

if(!username || !accountno || !password)
{
    alert("Please fill all the fields");
}
else{
    alert("registration completed");
}
}

