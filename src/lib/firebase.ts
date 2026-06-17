import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBOw2rWaoFPLTvA9FfFq8wb32ErKMQ0s_A",
  authDomain: "manzilix-90c14.firebaseapp.com",
  projectId: "manzilix-90c14",
  storageBucket: "manzilix-90c14.firebasestorage.app",
  messagingSenderId: "903908342131",
  appId: "1:903908342131:web:0c14c081bde4593c9aed06",
  measurementId: "G-8LTMP7SR33",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);