import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAhiL_6PT5IdkBeKCJZHNFz-pvrJ53kUSY",
  authDomain: "sql-individual-d942c.firebaseapp.com",
  projectId: "sql-individual-d942c",
  storageBucket: "sql-individual-d942c.firebasestorage.app",
  messagingSenderId: "885105195804",
  appId: "1:885105195804:web:7a6a994d0404d5524a98d9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };