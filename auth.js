function register(){
const user=document.getElementById("username").value;
const pass=document.getElementById("password").value;

saveData("user_"+user,pass);
alert("Registered!");
}

function login(){
const user=document.getElementById("username").value;
const pass=document.getElementById("password").value;

const stored=getData("user_"+user);

if(stored===pass){
alert("Login Successful");
showPage("welcomePage");
}else{
alert("Invalid Credentials");
}
}