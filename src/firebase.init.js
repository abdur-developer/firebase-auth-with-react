import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAIgm3kZGp_xPC_Pt-4S9Pj8l2xquWf1Z0",
  authDomain: "for-first-react.firebaseapp.com",
  projectId: "for-first-react",
  storageBucket: "for-first-react.firebasestorage.app",
  messagingSenderId: "443734893840",
  appId: "1:443734893840:web:10f837f452068c56e7b195"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export {app};