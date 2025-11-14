
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout, getUserData } from "@/utils/authUtils";
import { Button } from "@/components/ui/button";
import { Menu, X, Search, Bell } from "lucide-react";
import UserAvatar from "./UserAvatar";
import chaseLogo from "@/assets/chase-logo.jpg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const userData = getUserData();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container max-w-7xl mx-auto">
        {/* Top navigation */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className="flex items-center">
              <img src={chaseLogo} alt="Chase Bank" className="h-14 md:h-16 lg:h-18 w-auto object-contain" />
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link to="/dashboard" className="text-gray-700 hover:text-chase-blue font-medium">
                Accounts
              </Link>
              <Link to="/transfer" className="text-gray-700 hover:text-chase-blue font-medium">
                Transfer
              </Link>
              <Link to="/activity" className="text-gray-700 hover:text-chase-blue font-medium">
                Activity
              </Link>
              <a href="https://www.chase.com/personal/credit-cards/bill-pay" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-chase-blue font-medium">
                Pay Bills
              </a>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-chase-blue">
              <Search size={20} />
            </button>
            <button className="text-gray-700 hover:text-chase-blue">
              <Bell size={20} />
            </button>
            <div className="hidden md:block relative group">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-chase-blue">
                <UserAvatar />
              </button>
              <div className="absolute right-0 w-48 mt-2 py-2 bg-white rounded-md shadow-xl z-20 invisible group-hover:visible">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-medium">Jonathan Roumie</p>
                  <p className="text-xs text-gray-500">{userData?.email}</p>
                </div>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Account Settings
                </a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Security Center
                </a>
                <button 
                  onClick={handleLogout} 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <nav className="flex flex-col py-2">
              <Link 
                to="/dashboard" 
                className="px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Accounts
              </Link>
              <Link 
                to="/transfer" 
                className="px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Transfer
              </Link>
              <Link 
                to="/activity" 
                className="px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Activity
              </Link>
              <a 
                href="#" 
                className="px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Pay Bills
              </a>
              <button 
                onClick={handleLogout} 
                className="px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
              >
                Sign Out
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
