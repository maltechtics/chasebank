
import { Link } from "react-router-dom";
import { getUserData, formatCurrency, formatDate } from "@/utils/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { downloadReceipt } from "@/utils/downloadUtils";

const RecentTransactions = () => {
  const userData = getUserData();
  
  if (!userData || !userData.transactions) {
    return null;
  }
  
  // Get the 5 most recent transactions
  const recentTransactions = [...userData.transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
  
  return (
    <Card className="shadow-chase-lg hover:shadow-chase-xl transition-all duration-300 border-2 border-transparent hover:border-blue-100 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-chase-blue to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-10 transform -skew-y-6 translate-y-12"></div>
        <div className="flex items-center justify-between relative z-10">
          <CardTitle className="text-xl font-bold">Recent Transactions</CardTitle>
          <Link to="/activity" className="text-sm text-blue-100 hover:text-white transition-all duration-200 font-medium hover:underline">
            View All Transactions →
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-200">
          {recentTransactions.map((transaction, index) => (
            <div 
              key={transaction.id} 
              className="p-4 sm:p-6 flex justify-between items-center hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent transition-all duration-200 group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-900 group-hover:text-chase-blue transition-colors">{transaction.description}</p>
                <p className="text-sm text-gray-500">{formatDate(transaction.date)}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className={`font-bold text-lg ${
                  transaction.type === "deposit" ? "text-green-600" : "text-red-600"
                }`}>
                  {transaction.type === "deposit" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </div>
                <Button
                  onClick={() => downloadReceipt(transaction, userData.fullName, "****5678")}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-chase-blue hover:text-white rounded-lg"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          
          {recentTransactions.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No recent transactions found.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;
