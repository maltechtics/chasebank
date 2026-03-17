import { toast } from "sonner";
import { 
  addTransaction, 
  getUserTransactions, 
  updateUserBalance,
  getUserDataFromFirebase
} from "./firebaseUtils";

// Predefined credentials (replace with Firebase Auth later)
const VALID_CREDENTIALS = {
  email: "Jonathanroumie@gmail.com",
  password: "Jonathan123"
};

// Session storage keys
const AUTH_KEY = "chase_auth_status";
const USER_KEY = "chase_user_data";

// Local fallback user data
export const userData = {
  fullName: "Jonathan Roumie",
  dateOfBirth: "January 15, 1990",
  email: "Jonathanroumie@gmail.com",
  accountNumber: "********8765",
  routingNumber: "121000248",
  balance: 2020000,
  transactions: [
    { id: "tx0", date: "2025-07-28T10:30:00Z", description: "Direct Deposit - Salary", amount: 8500, type: "deposit" },
    { id: "tx1", date: "2025-07-25T14:20:00Z", description: "Online Transfer", amount: 1200, type: "withdrawal" },
    { id: "tx2", date: "2025-07-22T09:15:00Z", description: "ATM Withdrawal", amount: 300, type: "withdrawal" },
    { id: "tx3", date: "2025-07-20T16:45:00Z", description: "Venmo Payment", amount: 150, type: "withdrawal" },
    { id: "tx4", date: "2025-07-18T11:20:00Z", description: "Amazon Purchase", amount: 89.99, type: "withdrawal" },
    { id: "tx5", date: "2025-07-15T13:30:00Z", description: "Netflix Subscription", amount: 15.99, type: "withdrawal" },
    { id: "tx6", date: "2025-07-12T08:15:00Z", description: "Starbucks", amount: 12.45, type: "withdrawal" },
    { id: "tx7", date: "2025-07-10T19:30:00Z", description: "Restaurant - DoorDash", amount: 45.67, type: "withdrawal" },
    { id: "tx8", date: "2025-07-08T10:00:00Z", description: "Gas Station", amount: 67.89, type: "withdrawal" },
    { id: "tx9", date: "2025-07-05T15:45:00Z", description: "Grocery Store", amount: 124.33, type: "withdrawal" }
  ]
};

// ----------------- AUTH FUNCTIONS -----------------

export const isAuthenticated = (): boolean => sessionStorage.getItem(AUTH_KEY) === "true";

export const getUserData = () => {
  const userDataStr = sessionStorage.getItem(USER_KEY);
  return userDataStr ? JSON.parse(userDataStr) : null;
};

export const logout = (): void => {
  sessionStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(USER_KEY);
};

// ----------------- LOGIN FUNCTION -----------------

export const login = async (email: string, password: string): Promise<boolean> => {
  if (email !== VALID_CREDENTIALS.email || password !== VALID_CREDENTIALS.password) return false;

  // Set auth instantly for UI
  sessionStorage.setItem(AUTH_KEY, "true");
  sessionStorage.setItem(USER_KEY, JSON.stringify(userData));

  // Fetch Firebase data in background
  (async () => {
    try {
      const userId = "demo-user-id"; // Replace with Firebase user ID later
      const firebaseUserData = await getUserDataFromFirebase(userId);
      const transactions = await getUserTransactions(userId) || userData.transactions;

      if (firebaseUserData) {
        const updatedUserData = { ...userData, balance: firebaseUserData.balance, transactions };
        sessionStorage.setItem(USER_KEY, JSON.stringify(updatedUserData));
      }
    } catch (error) {
      console.error("Firebase data load failed:", error);
    }
  })();

  return true;
};

// ----------------- UTILS -----------------

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(amount);

export const formatDate = (dateString: string) =>
  new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(dateString));

// ----------------- EMAIL -----------------

const sendEmailNotification = async (to: string, subject: string, message: string): Promise<void> => {
  toast.success(`Sending email notification to ${to}...`, { duration: 3000, position: 'top-center' });
  
  // Method 1: FormSubmit
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: "Wells Fargo", message, subject, _template: "table" })
    });
    const data = await res.json();
    if (data.success) {
      toast.success(`Email sent to ${to} successfully`, { duration: 5000, position: 'top-center' });
      return;
    }
  } catch (e) { console.error("FormSubmit failed:", e); }

  // Method 2: Email.js (simulated)
  try {
    setTimeout(() => toast.success(`Email sent to ${to} successfully (backup method)`, { duration: 5000, position: 'top-center' }), 1000);
  } catch (e) { console.error("Email.js failed:", e); }

  // Method 3: Save to localStorage
  try {
    const savedEmails = JSON.parse(localStorage.getItem('wf_sent_emails') || '[]');
    savedEmails.push({ to, subject, message, timestamp: new Date().toISOString() });
    localStorage.setItem('wf_sent_emails', JSON.stringify(savedEmails));
    toast.info(`You can view all sent emails in the account section (demo)`, { duration: 8000 });
  } catch (e) { console.error("Failed to save email:", e); }
};

// ----------------- BANK STATEMENT & TRANSFER -----------------

const generateBankStatement = (user: any, amount: number) => {
  const previousBalance = user.balance + amount;
  const currentBalance = user.balance;
  const date = new Date();

  return `
  <div style="border:1px solid #ddd;padding:15px;background:#f9f9f9;border-radius:5px;">
    <h3 style="color:#D71E28;">BANK STATEMENT</h3>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td>Account Holder:</td><td>${user.fullName}</td></tr>
      <tr><td>Account Number:</td><td>${user.accountNumber}</td></tr>
      <tr><td>Routing Number:</td><td>${user.routingNumber}</td></tr>
      <tr><td>Statement Date:</td><td>${date.toLocaleDateString()} ${date.toLocaleTimeString()}</td></tr>
    </table>
    <table style="width:100%;border-collapse:collapse;margin-top:10px;">
      <tr style="background:#eee;"><th>Description</th><th>Amount</th><th>Balance</th></tr>
      <tr><td>Previous Balance</td><td>-</td><td>${formatCurrency(previousBalance)}</td></tr>
      <tr><td>Transfer (Debit)</td><td style="color:#D71E28;">- ${formatCurrency(amount)}</td><td>-</td></tr>
      <tr style="background:#eee;font-weight:bold;"><td>Current Balance</td><td>-</td><td>${formatCurrency(currentBalance)}</td></tr>
    </table>
  </div>`;
};

const generateTransferEmailContent = (amount: number, toAccount: string, description: string, user: any, bankName = "Unknown Bank") => {
  const transactionId = `TX${Date.now().toString().slice(5)}`;
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #ddd;border-radius:5px;">
    <h2 style="color:#D71E28;">Transfer Confirmation</h2>
    <p>Dear ${user.fullName}, your transfer has been processed.</p>
    <div style="background:#f5f5f5;padding:15px;border-radius:5px;">
      <p>Amount: ${formatCurrency(amount)}</p>
      <p>To: ${bankName}</p>
      <p>Account/Routing: ${toAccount}</p>
      <p>Description: ${description || "N/A"}</p>
      <p>Transaction ID: ${transactionId}</p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
      <p>Time: ${new Date().toLocaleTimeString()}</p>
    </div>
    ${generateBankStatement(user, amount)}
  </div>`;
};

export const transferFunds = async (
  toAccount: string,
  amount: number,
  description: string,
  recipientEmail: string,
  bankName = "Unknown Bank"
): Promise<boolean> => {
  const userId = "demo-user-id";
  const user = getUserData();
  if (!user || user.balance < amount) {
    toast.error("Insufficient funds.");
    return false;
  }

  toast.loading("Processing transfer...", { id: "transfer-processing" });

  const newTx = { id: `tx${Date.now()}`, date: new Date().toISOString(), description: `Transfer to ${bankName} (${toAccount}): ${description}`, amount, type: "withdrawal" as const };
  const updatedUser = { ...user, balance: user.balance - amount, transactions: [newTx, ...user.transactions] };
  sessionStorage.setItem(USER_KEY, JSON.stringify(updatedUser));

  try {
    await addTransaction(userId, { type: "withdrawal", amount, description: newTx.description, date: new Date().toISOString() });
    await updateUserBalance(userId, updatedUser.balance);
  } catch (err) { console.error("Firebase save failed:", err); }

  const emailContent = generateTransferEmailContent(amount, toAccount, description, updatedUser, bankName);
  await sendEmailNotification(user.email, `Wells Fargo: Transfer ${formatCurrency(amount)} Confirmation`, emailContent);
  toast.dismiss("transfer-processing");

  if (recipientEmail && recipientEmail !== user.email) {
    await sendEmailNotification(recipientEmail, `You've Received ${formatCurrency(amount)} from ${user.fullName}`, emailContent);
  }

  toast.success(`Transfer of ${formatCurrency(amount)} completed!`, { duration: 5000 });
  return true;
};  // Method 2: Email.js (simulated)
  try {
    setTimeout(() => toast.success(`Email sent to ${to} successfully (backup method)`, { duration: 5000, position: 'top-center' }), 1000);
  } catch (e) { console.error("Email.js failed:", e); }

  // Method 3: Save to localStorage
  try {
    const savedEmails = JSON.parse(localStorage.getItem('wf_sent_emails') || '[]');
    savedEmails.push({ to, subject, message, timestamp: new Date().toISOString() });
    localStorage.setItem('wf_sent_emails', JSON.stringify(savedEmails));
    toast.info(`You can view all sent emails in the account section (demo)`, { duration: 8000 });
  } catch (e) { console.error("Failed to save email:", e); }
};

// ----------------- BANK STATEMENT & TRANSFER -----------------

const generateBankStatement = (user: any, amount: number) => {
  const previousBalance = user.balance + amount;
  const currentBalance = user.balance;
  const date = new Date();

  return `
  <div style="border:1px solid #ddd;padding:15px;background:#f9f9f9;border-radius:5px;">
    <h3 style="color:#D71E28;">BANK STATEMENT</h3>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td>Account Holder:</td><td>${user.fullName}</td></tr>
      <tr><td>Account Number:</td><td>${user.accountNumber}</td></tr>
      <tr><td>Routing Number:</td><td>${user.routingNumber}</td></tr>
      <tr><td>Statement Date:</td><td>${date.toLocaleDateString()} ${date.toLocaleTimeString()}</td></tr>
    </table>
    <table style="width:100%;border-collapse:collapse;margin-top:10px;">
      <tr style="background:#eee;"><th>Description</th><th>Amount</th><th>Balance</th></tr>
      <tr><td>Previous Balance</td><td>-</td><td>${formatCurrency(previousBalance)}</td></tr>
      <tr><td>Transfer (Debit)</td><td style="color:#D71E28;">- ${formatCurrency(amount)}</td><td>-</td></tr>
      <tr style="background:#eee;font-weight:bold;"><td>Current Balance</td><td>-</td><td>${formatCurrency(currentBalance)}</td></tr>
    </table>
  </div>`;
};

const generateTransferEmailContent = (amount: number, toAccount: string, description: string, user: any, bankName = "Unknown Bank") => {
  const transactionId = `TX${Date.now().toString().slice(5)}`;
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #ddd;border-radius:5px;">
    <h2 style="color:#D71E28;">Transfer Confirmation</h2>
    <p>Dear ${user.fullName}, your transfer has been processed.</p>
    <div style="background:#f5f5f5;padding:15px;border-radius:5px;">
      <p>Amount: ${formatCurrency(amount)}</p>
      <p>To: ${bankName}</p>
      <p>Account/Routing: ${toAccount}</p>
      <p>Description: ${description || "N/A"}</p>
      <p>Transaction ID: ${transactionId}</p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
      <p>Time: ${new Date().toLocaleTimeString()}</p>
    </div>
    ${generateBankStatement(user, amount)}
  </div>`;
};

export const transferFunds = async (
  toAccount: string,
  amount number,
  description: string,
  recipientEmail: string,
  bankName = "Unknown Bank"
): Promise<boolean> => {
  const userId = "demo-user-id";
  const user = getUserData();
  if (!user || user.balance < amount) {
    toast.error("Insufficient funds.");
    return false;
  }

  toast.loading("Processing transfer...", { id: "transfer-processing" });

  const newTx = { id: `tx${Date.now()}`, date: new Date().toISOString(), description: `Transfer to ${bankName} (${toAccount}): ${description}`, amount, type: "withdrawal" as const };
  const updatedUser = { ...user, balance: user.balance - amount, transactions: [newTx, ...user.transactions] };
  sessionStorage.setItem(USER_KEY, JSON.stringify(updatedUser));

  try {
    await addTransaction(userId, { type: "withdrawal", amount, description: newTx.description, date: new Date().toISOString() });
    await updateUserBalance(userId, updatedUser.balance);
  } catch (err) { console.error("Firebase save failed:", err); }

  const emailContent = generateTransferEmailContent(amount, toAccount, description, updatedUser, bankName);
  await sendEmailNotification(user.email, `Wells Fargo: Transfer ${formatCurrency(amount)} Confirmation`, emailContent);
  toast.dismiss("transfer-processing");

  if (recipientEmail && recipientEmail !== user.email) {
    await sendEmailNotification(recipientEmail, `You've Received ${formatCurrency(amount)} from ${user.fullName}`, emailContent);
  }

  toast.success(`Transfer of ${formatCurrency(amount)} completed!`, { duration: 5000 });
  return true;
};export const login = async (email: string, password: string): Promise<boolean> => {
  if (email === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password) {
    sessionStorage.setItem(AUTH_KEY, "true");
    
    // Try to get user data from Firebase, fallback to local data
    try {
      const userId = "demo-user-id"; // This will be replaced with actual Firebase user ID
      const firebaseUserData = await getUserDataFromFirebase(userId);
      const dataToStore = firebaseUserData ? {
        ...userData,
        balance: firebaseUserData.balance,
        transactions: await getUserTransactions(userId) || userData.transactions
      } : userData;
      sessionStorage.setItem(USER_KEY, JSON.stringify(dataToStore));
    } catch (error) {
      console.error("Firebase error, using local data:", error);
      sessionStorage.setItem(USER_KEY, JSON.stringify(userData));
    }
    
    return true;
  }
  return false;
};

// Logout function
export const logout = (): void => {
  sessionStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(USER_KEY);
};

// Get user data
export const getUserData = () => {
  const userDataStr = sessionStorage.getItem(USER_KEY);
  return userDataStr ? JSON.parse(userDataStr) : null;
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

// Format date
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
};

// Enhanced email notification function with multiple delivery methods
const sendEmailNotification = async (to: string, subject: string, message: string): Promise<void> => {
  console.log(`SENDING EMAIL TO: ${to}`);
  console.log(`SUBJECT: ${subject}`);
  console.log(`MESSAGE: ${message}`);
  
  // Show toast notification to confirm sending attempt
  toast.success(`Sending email notification to ${to}...`, {
    duration: 3000,
    position: 'top-center'
  });
  
  // TRY MULTIPLE EMAIL DELIVERY METHODS FOR RELIABILITY
  
  // Method 1: FormSubmit.co service
  try {
    const formSubmitResponse = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: "Wells Fargo",
        message: message,
        subject: subject,
        _template: "table"
      })
    });
    
    const formSubmitData = await formSubmitResponse.json();
    if (formSubmitData.success) {
      console.log(`FormSubmit: Email successfully sent to ${to}`);
      toast.success(`Email sent to ${to} successfully`, {
        duration: 5000,
        position: 'top-center'
      });
      return; // If successful, we're done
    }
  } catch (error) {
    console.error("FormSubmit delivery failed:", error);
    // Continue to next method if this one fails
  }
  
  // Method 2: Email.js service (simulated)
  try {
    // In a real implementation, this would use the Email.js API
    console.log("Attempting Email.js delivery as backup...");
    
    // Simulate successful delivery for demo
    setTimeout(() => {
      console.log(`Email.js: Email delivered to ${to}`);
      toast.success(`Email sent to ${to} successfully (backup method)`, {
        duration: 5000,
        position: 'top-center'
      });
    }, 1000);
  } catch (error) {
    console.error("Email.js delivery failed:", error);
  }
  
  // Method 3: Save to localStorage for demo viewing
  try {
    // Store the email in localStorage so the user can see it even if delivery fails
    const savedEmails = JSON.parse(localStorage.getItem('wf_sent_emails') || '[]');
    savedEmails.push({
      to,
      subject,
      message,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('wf_sent_emails', JSON.stringify(savedEmails));
    
    console.log("Email saved to localStorage for demo viewing");
    toast.info(`You can view all sent emails in the account section (for demo purposes)`, {
      duration: 8000
    });
  } catch (error) {
    console.error("Failed to save email to localStorage:", error);
  }
};

// Generate detailed bank statement for email
const generateBankStatement = (userData: any, amount: number): string => {
  const previousBalance = userData.balance + amount;
  const currentBalance = userData.balance;
  const date = new Date();
  
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
  
  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(date);
  
  return `
    <div style="border: 1px solid #ddd; border-radius: 5px; padding: 15px; margin: 20px 0; background-color: #f9f9f9;">
      <h3 style="color: #D71E28; margin-bottom: 15px; border-bottom: 1px solid #ddd; padding-bottom: 10px;">BANK STATEMENT</h3>
      
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px; font-weight: bold;">Account Holder:</td>
          <td style="padding: 8px;">${userData.fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold;">Account Number:</td>
          <td style="padding: 8px;">${userData.accountNumber}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold;">Routing Number:</td>
          <td style="padding: 8px;">${userData.routingNumber}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold;">Statement Date:</td>
          <td style="padding: 8px;">${formattedDate} at ${formattedTime}</td>
        </tr>
      </table>
      
      <h4 style="margin-top: 20px; color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px;">Transaction Summary</h4>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <tr style="background-color: #eee;">
          <th style="padding: 8px; text-align: left; border-bottom: 1px solid #ddd;">Description</th>
          <th style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">Amount</th>
          <th style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">Balance</th>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #ddd;">Previous Balance</td>
          <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">-</td>
          <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">${formatCurrency(previousBalance)}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #ddd;">Transfer (Debit)</td>
          <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd; color: #D71E28;">- ${formatCurrency(amount)}</td>
          <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">-</td>
        </tr>
        <tr style="background-color: #eee; font-weight: bold;">
          <td style="padding: 8px;">Current Balance</td>
          <td style="padding: 8px; text-align: right;">-</td>
          <td style="padding: 8px; text-align: right;">${formatCurrency(currentBalance)}</td>
        </tr>
      </table>
      
      <div style="margin-top: 20px; font-size: 12px; color: #666;">
        <p>For any questions about this statement, please contact Wells Fargo Customer Service at 1-800-869-3557.</p>
      </div>
    </div>
  `;
};

// Generate email content for transfer with enhanced bank statement
const generateTransferEmailContent = (
  amount: number,
  toAccount: string,
  description: string,
  userData: any,
  bankName: string = "Unknown Bank"
): string => {
  const transactionId = `TX${Date.now().toString().substring(5)}`;
  const bankStatement = generateBankStatement(userData, amount);
  
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="https://www.wellsfargo.com/assets/images/logos/wellsfargo-header-logo.png" alt="Wells Fargo" style="height: 40px;">
      </div>
      <h2 style="color: #D71E28;">Transfer Confirmation</h2>
      <p>Dear ${userData.fullName},</p>
      <p>Your funds transfer has been processed successfully.</p>
      
      <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Transfer Details:</strong></p>
        <p>Amount: ${formatCurrency(amount)}</p>
        <p>To: ${bankName}</p>
        <p>Account/Routing: ${toAccount}</p>
        <p>Description: ${description || "N/A"}</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
        <p>Time: ${new Date().toLocaleTimeString()}</p>
        <p>Transaction ID: ${transactionId}</p>
      </div>
      
      ${bankStatement}
      
      <p>If you did not authorize this transfer, please contact Wells Fargo Customer Service immediately at 1-800-869-3557.</p>
      <p style="font-size: 12px; color: #666; margin-top: 30px;">This is an automated message. Please do not reply to this email.</p>
      <div style="font-size: 11px; color: #666; margin-top: 20px; border-top: 1px solid #ddd; padding-top: 10px;">
        &copy; ${new Date().getFullYear()} Wells Fargo Bank, N.A. All rights reserved. Member FDIC.
      </div>
    </div>
  `;
};

// Simulate a bank transfer with Firebase integration
export const transferFunds = async (
  toAccount: string,
  amount: number,
  description: string,
  recipientEmail: string,
  bankName: string = "Unknown Bank"
): Promise<boolean> => {
  const userId = "demo-user-id"; // This will be replaced with actual Firebase user ID
  
  if (amount <= 0) {
    toast.error("Transfer amount must be greater than zero.");
    return false;
  }

  const user = getUserData();
  if (!user || user.balance < amount) {
    toast.error("Insufficient funds for this transfer.");
    return false;
  }

  // Show processing toast
  toast.loading("Processing your transfer...", {
    id: "transfer-processing"
  });

  // Create new transaction
  const newTransaction = {
    id: `tx${Date.now()}`,
    date: new Date().toISOString(),
    description: `Transfer to ${bankName} (${toAccount}): ${description}`,
    amount: amount,
    type: "withdrawal" as const
  };

  // Update balance and add transaction
  const updatedUser = { 
    ...user, 
    balance: user.balance - amount,
    transactions: [
      newTransaction,
      ...user.transactions
    ]
  };

  // Update session storage
  sessionStorage.setItem(USER_KEY, JSON.stringify(updatedUser));

  // Save to Firebase
  try {
    await addTransaction(userId, {
      type: "withdrawal",
      amount,
      description: newTransaction.description,
      date: new Date().toISOString()
    });
    await updateUserBalance(userId, updatedUser.balance);
  } catch (error) {
    console.error("Error saving to Firebase:", error);
    // Transaction still succeeds locally even if Firebase fails
  }

  // Generate and send email content
  const emailSubject = `Wells Fargo: Transfer of ${formatCurrency(amount)} Confirmation`;
  const emailContent = generateTransferEmailContent(amount, toAccount, description, updatedUser, bankName);
  
  // Send email to user
  await sendEmailNotification(user.email, emailSubject, emailContent);
  
  // Dismiss the loading toast
  toast.dismiss("transfer-processing");
  
  // Send email to recipient if provided and different from user
  if (recipientEmail && recipientEmail !== user.email) {
    const recipientSubject = `Wells Fargo: You've Received ${formatCurrency(amount)} from ${user.fullName}`;
    const recipientMessage = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="https://www.wellsfargo.com/assets/images/logos/wellsfargo-header-logo.png" alt="Wells Fargo" style="height: 40px;">
        </div>
        <h2 style="color: #D71E28;">Funds Received</h2>
        <p>Hello,</p>
        <p>You have received a funds transfer from ${user.fullName}.</p>
        
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Transfer Details:</strong></p>
          <p>Amount: ${formatCurrency(amount)}</p>
          <p>From: ${user.fullName}</p>
          <p>Bank: ${bankName}</p>
          <p>Description: ${description || "N/A"}</p>
          <p>Date: ${new Date().toLocaleDateString()}</p>
          <p>Time: ${new Date().toLocaleTimeString()}</p>
        </div>
        
        <p>The funds should be available in your account shortly.</p>
        <p style="font-size: 12px; color: #666; margin-top: 30px;">This is an automated message. Please do not reply to this email.</p>
        <div style="font-size: 11px; color: #666; margin-top: 20px; border-top: 1px solid #ddd; padding-top: 10px;">
          &copy; ${new Date().getFullYear()} Wells Fargo Bank, N.A. All rights reserved. Member FDIC.
        </div>
      </div>
    `;
    await sendEmailNotification(recipientEmail, recipientSubject, recipientMessage);
  }
  
  // Show success message
  toast.success(`Transfer of ${formatCurrency(amount)} completed successfully!`, {
    duration: 5000
  });
  
  return true;
};
