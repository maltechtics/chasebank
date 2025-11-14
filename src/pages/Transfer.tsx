
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "@/utils/authUtils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TransferForm from "@/components/TransferForm";

const Transfer = () => {
  const navigate = useNavigate();

  // Check authentication status
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Transfer Money</h1>
          <p className="text-gray-600">Send money to accounts at Chase or other financial institutions across the USA.</p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <TransferForm />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Transfer;
