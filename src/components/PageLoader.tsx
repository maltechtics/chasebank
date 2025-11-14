import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import chaseLogo from "@/assets/chase-logo.jpg";

const PageLoader = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center space-y-4">
        <img 
          src={chaseLogo} 
          alt="Chase Bank" 
          className="h-20 w-auto animate-pulse"
        />
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-chase-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-chase-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-chase-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
        <p className="text-chase-blue font-medium">Loading...</p>
      </div>
    </div>
  );
};

export default PageLoader;
