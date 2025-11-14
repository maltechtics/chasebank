
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { transferFunds, formatCurrency, getUserData } from "@/utils/authUtils";
import { toast } from "sonner";

const TransferForm = () => {
  const userData = getUserData();
  const [amount, setAmount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [transferType, setTransferType] = useState("external");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!amount || !toAccount) {
      toast.error("Please enter both amount and account number");
      return;
    }
    
    if (!recipientEmail) {
      toast.error("Please enter recipient email");
      return;
    }
    
    const amountValue = parseFloat(amount);
    
    if (isNaN(amountValue) || amountValue <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    setLoading(true);
    
    try {
      // Simplified - removed bank selection
      const bankName = "Wells Fargo";
      
      // Call the transferFunds function which handles the email sending
      const success = await transferFunds(
        toAccount,
        amountValue,
        description,
        recipientEmail,
        bankName
      );
      
      if (success) {
        // Reset form after successful transfer
        setAmount("");
        setToAccount("");
        setRecipientEmail("");
        setDescription("");
        
        // Confirm email was sent
        toast.success(`Email confirmation has been sent to ${userData?.email}`, {
          duration: 8000,
          position: "top-center"
        });
      }
    } catch (error) {
      console.error("Transfer error:", error);
      toast.error("There was an error processing your transfer. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader className="bg-gray-50 border-b">
        <CardTitle className="text-xl font-semibold">Transfer Money</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="transferType">Transfer Type</Label>
            <Select
              value={transferType}
              onValueChange={setTransferType}
            >
              <SelectTrigger id="transferType" className="w-full">
                <SelectValue placeholder="Select transfer type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="internal">Between my accounts</SelectItem>
                <SelectItem value="external">To someone else</SelectItem>
                <SelectItem value="wire">Wire transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="fromAccount">From Account</Label>
            <Select defaultValue="primary">
              <SelectTrigger id="fromAccount" className="w-full">
                <SelectValue placeholder="Select account" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="primary">
                  Premium Checking (x{userData?.accountNumber.slice(-4)}) - {formatCurrency(userData?.balance || 0)}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="toAccount">To Account Number or Routing</Label>
            <Input
              id="toAccount"
              value={toAccount}
              onChange={(e) => setToAccount(e.target.value)}
              placeholder="Enter account number"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="recipientEmail">Recipient Email</Label>
            <Input
              id="recipientEmail"
              type="email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              placeholder="Enter recipient email"
              required
            />
            <p className="text-sm text-gray-500">
              The recipient will receive a notification when the transfer is complete.
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">$</span>
              </div>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8"
                placeholder="0.00"
                step="0.01"
                min="0.01"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter a description for this transfer"
              rows={3}
            />
          </div>
          
          <Button
            type="submit"
            className="wf-btn-primary w-full"
            disabled={loading}
          >
            {loading ? "Processing Transfer..." : "Transfer Money"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TransferForm;
