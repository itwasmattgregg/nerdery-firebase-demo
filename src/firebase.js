import Firebase from "firebase";
import "@firebase/firestore";

const firebaseApp = Firebase.initializeApp({
  apiKey: "AIzaSyBwARcQLLYLApTZeES4IQ1tH0b1_YWJvGU",
  authDomain: "fir-nerdery.firebaseapp.com",
  databaseURL: "https://fir-nerdery.firebaseio.com",
  projectId: "fir-nerdery",
  storageBucket: "fir-nerdery.appspot.com",
  messagingSenderId: "869358593081",
});

export const rtdb = firebaseApp.database();
export const db = firebaseApp.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);
