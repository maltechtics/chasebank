# Firebase Setup Instructions

This application is now Firebase-ready! Follow these steps to connect your Firebase project:

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" and follow the setup wizard
3. Enable Firestore Database and Authentication in your project

## Step 2: Get Your Firebase Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll down to "Your apps" section
3. Click the web icon (</>) to add a web app
4. Copy your Firebase configuration object

## Step 3: Update Firebase Configuration

Open `src/config/firebase.ts` and replace the placeholder values with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 4: Set Up Firestore Collections

Your Firestore database needs these collections:

### Users Collection (`users`)
```
{
  userId: string,
  email: string,
  fullName: string,
  balance: number,
  accountNumber: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Transactions Collection (`transactions`)
```
{
  id: string,
  userId: string,
  type: "deposit" | "withdrawal",
  amount: number,
  description: string,
  date: string,
  createdAt: timestamp
}
```

## Step 5: Set Up Firestore Rules

In Firebase Console, go to Firestore Database > Rules and add:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only read/write their own transactions
    match /transactions/{transactionId} {
      allow read, write: if request.auth != null && 
                           resource.data.userId == request.auth.uid;
    }
  }
}
```

## Step 6: Enable Authentication

1. In Firebase Console, go to Authentication
2. Click "Get Started"
3. Enable "Email/Password" sign-in method

## Features Now Available

Once Firebase is configured, your app will:

- ✅ Store all transactions in Firebase Firestore
- ✅ Sync user balance across sessions
- ✅ Download receipts for any past transaction
- ✅ Generate statements with all transaction history
- ✅ Persist data even after logout/login

## Testing

After setup, test the integration:

1. Login with demo credentials
2. Make a transfer
3. Check Firestore Console to see the transaction
4. Logout and login again - your data should persist
5. Download receipts and statements - they'll include all Firebase data

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Get Started](https://firebase.google.com/docs/firestore/quickstart)
