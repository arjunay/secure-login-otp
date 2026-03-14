import { auth, db } from "./firebase-config.js"; 
 
import { 
createUserWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"; 
 
import { 
doc, 
setDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"; 
 
window.register = async function(){ 
 
const email = document.getElementById("email").value; 
const password = document.getElementById("password").value; 
 
try{ 
 
const userCredential = await 
createUserWithEmailAndPassword(auth,email,password); 
 
await setDoc(doc(db,"users",userCredential.user.uid),{ 
 
email: email, 
failedAttempts:0, 
accountLocked:false, 
createdAt:new Date() 
 
}); 
 
alert("Registration Successful"); 
 
window.location="index.html"; 
 
} 
 
catch(error){ 
 
alert(error.message); 
 
} 
 
}