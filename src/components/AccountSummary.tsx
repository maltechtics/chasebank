
import { Link } from "react-router-dom";
import { getUserData, formatCurrency } from "@/utils/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AccountSummary = () => {
  const userData = getUserData();
  
  if (!userData) {
    return null;
  }
  
  return (
    <Card className="shadow-chase-lg hover:shadow-chase-xl transition-all duration-300 border-2 border-transparent hover:border-blue-100 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-chase-blue to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-10 transform -skew-y-6 translate-y-12"></div>
        <div className="flex items-center justify-between relative z-10">
          <CardTitle className="text-xl font-bold">Account Summary</CardTitle>
          <Link to="/activity" className="text-sm text-blue-100 hover:text-white transition-all duration-200 font-medium hover:underline">
            View All Accounts →
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border-b border-gray-200 bg-gradient-to-br from-gray-50 to-white">
          <div className="p-4 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Premium Checking Account</h3>
                <p className="text-sm text-gray-500 font-medium">****{userData.accountNumber.slice(-4)}</p>
              </div>
              <div className="text-right bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <p className="text-sm text-gray-600 mb-1 font-medium">Available balance</p>
                <p className="text-2xl sm:text-3xl font-bold text-chase-blue">
                  {formatCurrency(userData.balance)}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50">
          <Link 
            to="/transfer" 
            className="group flex flex-col items-center p-5 bg-white rounded-xl hover:shadow-chase-lg transition-all duration-300 border-2 border-gray-200 hover:border-chase-blue transform hover:-translate-y-1"
          >
            <span className="text-chase-blue font-bold mb-1 text-lg group-hover:scale-110 transition-transform">Transfer</span>
            <span className="text-sm text-gray-600">Move your money</span>
          </Link>
          
          <Link 
            to="/activity" 
            className="group flex flex-col items-center p-5 bg-white rounded-xl hover:shadow-chase-lg transition-all duration-300 border-2 border-gray-200 hover:border-chase-blue transform hover:-translate-y-1"
          >
            <span className="text-chase-blue font-bold mb-1 text-lg group-hover:scale-110 transition-transform">Activity</span>
            <span className="text-sm text-gray-600">Review transactions</span>
          </Link>
          
          <a 
            href="#" 
            className="group flex flex-col items-center p-5 bg-white rounded-xl hover:shadow-chase-lg transition-all duration-300 border-2 border-gray-200 hover:border-chase-blue transform hover:-translate-y-1"
          >
            <span className="text-chase-blue font-bold mb-1 text-lg group-hover:scale-110 transition-transform">Statements</span>
            <span className="text-sm text-gray-600">View documents</span>
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccountSummary;
