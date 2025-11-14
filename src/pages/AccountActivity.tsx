
import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, getUserData, formatCurrency, formatDate } from "@/utils/authUtils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { downloadReceipt, downloadStatement } from "@/utils/downloadUtils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AccountActivity = () => {
  const navigate = useNavigate();
  const userData = getUserData();
  const [filter, setFilter] = useState("all");
  
  // Check authentication status
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/");
    }
  }, [navigate]);

  if (!userData) {
    return null;
  }

  // Filter transactions based on selected filter - moved to useMemo for performance
  const filteredTransactions = useMemo(() => {
    return [...userData.transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .filter(transaction => {
        if (filter === "all") return true;
        return transaction.type === filter;
      });
  }, [userData.transactions, filter]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Account Activity</h1>
          <p className="text-gray-600">Review your recent transactions and account activity.</p>
        </div>
        
        <Card>
          <CardHeader className="bg-gray-50 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold">Premium Checking Account</CardTitle>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-gray-500">Available balance</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {formatCurrency(userData.balance)}
                  </p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="py-4 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Transaction History</h3>
              
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => downloadStatement(userData.transactions, userData.fullName, "****5678", userData.balance)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Statement
                </Button>
                
                <div className="w-48">
                <Select
                  value={filter}
                  onValueChange={setFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Filter transactions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All transactions</SelectItem>
                    <SelectItem value="deposit">Deposits only</SelectItem>
                    <SelectItem value="withdrawal">Withdrawals only</SelectItem>
                  </SelectContent>
                </Select>
                </div>
              </div>
            </div>
            
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id} className="hover:bg-gray-50">
                      <TableCell>{formatDate(transaction.date)}</TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell className={`text-right ${
                        transaction.type === "deposit" ? "text-green-600 font-medium" : "text-red-600 font-medium"
                      }`}>
                        {transaction.type === "deposit" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          onClick={() => downloadReceipt(transaction, userData.fullName, "****5678")}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  
                  {filteredTransactions.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                        No transactions found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
      
      <Footer />
    </div>
  );
};

export default AccountActivity;
