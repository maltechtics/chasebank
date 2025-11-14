
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "@/utils/authUtils";

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // If already authenticated, go to dashboard, otherwise go to login
    if (isAuthenticated()) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  }, [navigate]);
  
  // Return a loading state or nothing as this is just a redirect
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-gray-400">Loading...</div>
    </div>
  );
};

export default Index;
