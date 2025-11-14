
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/utils/authUtils";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import chaseLogo from "@/assets/chase-logo.jpg";
import WelcomeNotification from "@/components/WelcomeNotification";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate network request
    setTimeout(async () => {
      const success = await login(email, password);
      if (success) {
        toast.success("Login successful");
        setUserName("Jonathan Roumie");
        setShowWelcome(true);
        
        // Navigate after showing welcome notification
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        toast.error("Invalid credentials. Please try again.");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
      {showWelcome && (
        <WelcomeNotification 
          userName={userName} 
          onClose={() => setShowWelcome(false)} 
        />
      )}
      
      <header className="border-b border-gray-200 py-4 bg-white shadow-sm">
        <div className="container max-w-7xl mx-auto px-4">
          <img src={chaseLogo} alt="Chase Bank" className="h-16 md:h-20 w-auto animate-fade-in" />
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-chase-xl p-8 sm:p-10 animate-scale-in border-2 border-gray-100">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold chase-gradient-text mb-2">Sign In</h1>
            <p className="text-gray-600 text-lg">Access your accounts securely</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Username or email
              </label>
              <Input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded"
                required
                placeholder="Enter username or email"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <a href="#" className="text-xs text-chase-blue hover:text-chase-navy">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border rounded"
                required
                placeholder="Enter password"
              />
            </div>
            
            <div className="flex items-center">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                className="h-4 w-4 text-chase-blue focus:ring-chase-blue border-gray-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                Save username
              </label>
            </div>
            
            <Button
              type="submit"
              className="w-full chase-btn-primary"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Don't have an account?
                </span>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-1 gap-3">
              <a
                href="https://www.chase.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:border-chase-blue"
              >
                Enroll now
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-100 border-t border-gray-200 py-4">
        <div className="container max-w-7xl mx-auto px-4 text-xs text-center text-gray-600">
          <p className="mb-2">© 2025 Chase Bank. All rights reserved. Member FDIC.</p>
          <div className="flex justify-center space-x-4">
            <a href="https://www.chase.com/digital/resources/privacy-security" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-chase-blue transition-colors">Privacy</a>
            <a href="https://www.chase.com/digital/resources/privacy-security" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-chase-blue transition-colors">Security</a>
            <a href="https://www.chase.com/digital/resources/terms-of-use" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-chase-blue transition-colors">Terms & Conditions</a>
            <a href="https://www.chase.com/digital/resources/privacy-security/ad-choices" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-chase-blue transition-colors">Ad Choices</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
