import { auth, db } from "./firebase-config.js"; 
 
import { 
doc, 
getDoc, 
updateDoc, 
collection, 
addDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"; 
 
let timeLeft = 60; 
let timer; 
 
// Start timer automatically 
window.onload = function(){ 
startTimer(); 
}; 
 
function startTimer(){ 
 
const timerElement = document.getElementById("timer"); 
 
timer = setInterval(function(){ 
 
timeLeft--; 
 
timerElement.innerText = "OTP expires in: " + timeLeft + " seconds"; 
 
if(timeLeft <= 0){ 
 
clearInterval(timer); 
 
timerElement.innerText = "OTP expired"; 
 
document.getElementById("resendBtn").disabled = false; 
 
} 
 
},1000); 
 
} 
 
 
window.verifyOTP = async function(){ 
 
const enteredOTP = document.getElementById("otpInput").value; 
const storedOTP = sessionStorage.getItem("otp"); 
const uid = sessionStorage.getItem("uid"); 
 
if(timeLeft <= 0){ 
 
alert("OTP expired. Please resend OTP."); 
return; 
 
} 
 
try{ 
 
const userRef = doc(db,"users",uid); 
const userSnap = await getDoc(userRef); 
 
let attempts = userSnap.data().failedAttempts; 
 
// Correct OTP 
if(enteredOTP == storedOTP){ 
 
await updateDoc(userRef,{ 
failedAttempts:0 
}); 
 
await addDoc(collection(db,"loginHistory"),{ 
 
email:auth.currentUser.email, 
loginTime:new Date() 
 
}); 
 
alert("Login Successful"); 
 
window.location="dashboard.html"; 
 
} 
 
// Wrong OTP 
else{ 
 
attempts++; 
 
if(attempts >= 3){ 
 
await updateDoc(userRef,{ 
failedAttempts:attempts, 
accountLocked:true 
}); 
 
alert("Account Locked due to multiple wrong OTP attempts"); 
 
window.location="index.html"; 
 
} 
 
else{ 
 
await updateDoc(userRef,{ 
failedAttempts:attempts 
}); 
 
alert("Wrong OTP. Attempt "+attempts+" of 3"); 
 
} 
 
} 
 
} 
 
catch(error){ 
 
alert("Error verifying OTP: " + error.message); 
 
} 
 
}; 
 
 
window.resendOTP = function(){ 
 
const newOTP = Math.floor(100000 + Math.random()*900000); 
 
sessionStorage.setItem("otp",newOTP); 
 
alert("New OTP: " + newOTP); 
 
timeLeft = 60; 
 
document.getElementById("resendBtn").disabled = true; 
 
startTimer(); 
 
};