import { auth } from "./firebase-config.js"; 
 
import { 
signOut 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"; 
 
window.logout = async function(){ 
 
await signOut(auth); 
 
window.location="index.html"; 
 
} 