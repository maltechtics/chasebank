import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  Timestamp,
  updateDoc,
  doc,
  getDoc
} from 'firebase/firestore';
import { db } from '@/config/firebase';

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  description: string;
  date: string;
  userId: string;
}

export interface UserData {
  userId: string;
  email: string;
  fullName: string;
  balance: number;
  accountNumber: string;
}

// Add a new transaction to Firebase
export const addTransaction = async (userId: string, transaction: Omit<Transaction, 'id' | 'userId'>) => {
  try {
    const transactionRef = await addDoc(collection(db, 'transactions'), {
      ...transaction,
      userId,
      createdAt: Timestamp.now()
    });
    return transactionRef.id;
  } catch (error) {
    console.error('Error adding transaction:', error);
    throw error;
  }
};

// Get all transactions for a user
export const getUserTransactions = async (userId: string): Promise<Transaction[]> => {
  try {
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Transaction));
  } catch (error) {
    console.error('Error getting transactions:', error);
    return [];
  }
};

// Update user balance in Firebase
export const updateUserBalance = async (userId: string, newBalance: number) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      balance: newBalance,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating balance:', error);
    throw error;
  }
};

// Get user data from Firebase
export const getUserDataFromFirebase = async (userId: string): Promise<UserData | null> => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return {
        userId,
        ...userSnap.data()
      } as UserData;
    }
    return null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

// Create or update user profile in Firebase
export const saveUserProfile = async (userId: string, userData: Partial<UserData>) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...userData,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
};
