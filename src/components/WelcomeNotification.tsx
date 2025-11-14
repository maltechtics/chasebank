import { useEffect, useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface WelcomeNotificationProps {
  userName: string;
  onClose: () => void;
}

const WelcomeNotification = ({ userName, onClose }: WelcomeNotificationProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed top-4 right-4 z-50 max-w-md w-full bg-white rounded-xl shadow-chase-xl border-2 border-green-500 overflow-hidden transition-all duration-300",
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      )}
    >
      <div className="relative p-6">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-chase-blue to-green-500"></div>
        
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <CheckCircle className="h-10 w-10 text-green-500 animate-scale-in" />
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1 animate-fade-in">
              Welcome Back, {userName}! 🎉
            </h3>
            <p className="text-sm text-gray-600 animate-fade-in" style={{ animationDelay: '100ms' }}>
              You've successfully logged in to Chase Bank. Your account is secure and ready to use.
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <span>Logged in at {new Date().toLocaleTimeString()}</span>
            <span className="text-green-600 font-medium">Secure Connection ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeNotification;
