import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import {
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBk8UUzYpCXDMfDbjgiCoc0amngWJE763M",
    authDomain: "campus-lost-and-found-18bf1.firebaseapp.com",
    projectId: "campus-lost-and-found-18bf1",
    storageBucket: "campus-lost-and-found-18bf1.firebasestorage.app",
    messagingSenderId: "715773903896",
    appId:"1:715773903896:web:9d51f1722e6f423c106f6d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Connect Firestore
const db = getFirestore(app);

// Save student report
async function saveReport(report) {
    return await addDoc(collection(db, "reports"), {
        ...report,
        createdAt: new Date()
    });
}

export {  saveReport, auth, db };