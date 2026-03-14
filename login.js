import { auth, db } from "./firebase-config.js"; 
 
import { 
signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"; 
 
import { 
doc, 
getDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"; 
 
window.login = async function(){ 
 
const email = document.getElementById("email").value; 
const password = document.getElementById("password").value; 
 
try{ 
 
// Firebase authentication 
const userCredential = await signInWithEmailAndPassword(auth,email,password); 
 
// Get user document from Firestore 
const userRef = doc(db,"users",userCredential.user.uid); 
const userSnap = await getDoc(userRef); 
 
// Check if account is locked 
if(userSnap.data().accountLocked){ 
 
alert("Your account is locked. Please contact admin."); 
return; 
 
} 
 
// Generate 6-digit OTP 
const otp = Math.floor(100000 + Math.random()*900000); 
 
// Store OTP and UID in session 
sessionStorage.setItem("otp",otp); 
sessionStorage.setItem("uid",userCredential.user.uid); 
 
// Demo OTP display (later we replace with email OTP) 
alert("Your OTP is: " + otp); 
 
// Redirect to OTP page 
window.location="otp.html"; 
 
} 
 
catch(error){ 
 
alert("Login failed: " + error.message); 
 
} 
 
} 