
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, getUserData } from "@/utils/authUtils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AccountSummary from "@/components/AccountSummary";
import RecentTransactions from "@/components/RecentTransactions";
import UserAvatar from "@/components/UserAvatar";

const Dashboard = () => {
  const navigate = useNavigate();
  const userData = getUserData();

  // Check authentication status
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/");
    }
  }, [navigate]);

  const firstName = userData?.fullName.split(' ')[0] || 'Jonathan';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-chase-blue to-blue-600 text-white p-8 rounded-2xl shadow-chase-xl mb-8 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="animate-scale-in">
              <UserAvatar />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-1 animate-slide-in">Welcome back, {firstName}</h1>
              <p className="text-blue-100 text-lg animate-fade-up">Here's your financial overview as of {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <AccountSummary />
        </div>
        
        <div className="grid grid-cols-1 gap-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <RecentTransactions />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
