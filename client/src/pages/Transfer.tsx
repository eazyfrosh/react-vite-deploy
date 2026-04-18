import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

/* Transfer Page - Fintech Glassmorphism Design
   Features: Transfer form with recipient details, amount input, confirmation modal */

interface TransferFormData {
  recipientName: string;
  recipientBank: string;
  recipientAccount: string;
  amount: string;
}

export default function Transfer() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState<TransferFormData>({
    recipientName: '',
    recipientBank: '',
    recipientAccount: '',
    amount: '',
  });
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transferComplete, setTransferComplete] = useState(false);
  const [transferReference, setTransferReference] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.recipientName || !formData.recipientBank || !formData.recipientAccount || !formData.amount) {
      toast.error('Please fill in all fields');
      return;
    }

    if (parseFloat(formData.amount) <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    setShowConfirmation(true);
  };

  const handleConfirmTransfer = async () => {
    setIsProcessing(true);

    /* Simulate API call */
    await new Promise(resolve => setTimeout(resolve, 2000));

    const reference = `TRF-${Date.now().toString().slice(-6)}`;
    setTransferReference(reference);
    setTransferComplete(true);
    setIsProcessing(false);
  };

  const handleNewTransfer = () => {
    setTransferComplete(false);
    setShowConfirmation(false);
    setFormData({
      recipientName: '',
      recipientBank: '',
      recipientAccount: '',
      amount: '',
    });
  };

  const handleBackToDashboard = () => {
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={handleBackToDashboard}
            className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold text-foreground">Send Money</h1>
        </div>

        {/* Transfer Form Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6">
          {!transferComplete ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Recipient Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Recipient Information</h2>

                <div className="space-y-2">
                  <Label htmlFor="recipientName" className="text-sm font-medium text-foreground">
                    Recipient Name
                  </Label>
                  <Input
                    id="recipientName"
                    name="recipientName"
                    placeholder="John Doe"
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recipientBank" className="text-sm font-medium text-foreground">
                      Bank Name
                    </Label>
                    <Input
                      id="recipientBank"
                      name="recipientBank"
                      placeholder="First National Bank"
                      value={formData.recipientBank}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recipientAccount" className="text-sm font-medium text-foreground">
                      Account Number
                    </Label>
                    <Input
                      id="recipientAccount"
                      name="recipientAccount"
                      placeholder="1234567890"
                      value={formData.recipientAccount}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
              </div>

              {/* Transfer Amount Section */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                <h2 className="text-lg font-semibold text-foreground">Transfer Amount</h2>

                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-sm font-medium text-foreground">
                    Amount (USD)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">$</span>
                    <Input
                      id="amount"
                      name="amount"
                      type="number"
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="pl-8 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20 text-lg"
                    />
                  </div>
                </div>

                {/* Transfer Summary */}
                {formData.amount && (
                  <div className="bg-white/5 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="text-foreground font-semibold">${parseFloat(formData.amount).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Transfer Fee</span>
                      <span className="text-foreground font-semibold">$0.00</span>
                    </div>
                    <div className="border-t border-white/10 pt-2 flex justify-between items-center">
                      <span className="text-foreground font-semibold">Total</span>
                      <span className="text-cyan-400 font-bold text-lg">${parseFloat(formData.amount).toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-12 transition-all duration-300"
              >
                <Send className="w-4 h-4 mr-2" />
                Review Transfer
              </Button>
            </form>
          ) : (
            /* Success State */
            <div className="text-center space-y-6 py-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center animate-bounce">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Transfer Successful!</h2>
                <p className="text-muted-foreground">Your money has been sent successfully</p>
              </div>

              <div className="bg-white/5 rounded-xl p-6 space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient</span>
                  <span className="text-foreground font-semibold">{formData.recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="text-cyan-400 font-semibold">${parseFloat(formData.amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference</span>
                  <span className="text-foreground font-mono text-sm">{transferReference}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleNewTransfer}
                  variant="outline"
                  className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                >
                  New Transfer
                </Button>
        <Button
          onClick={() => setLocation('/dashboard')}
          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
        >
          Back to Dashboard
        </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">Confirm Transfer</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Please review the transfer details before proceeding
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Transfer Details */}
            <div className="bg-white/5 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Recipient</span>
                <span className="text-foreground font-semibold">{formData.recipientName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Bank</span>
                <span className="text-foreground font-semibold">{formData.recipientBank}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Account</span>
                <span className="text-foreground font-mono text-sm">...{formData.recipientAccount.slice(-4)}</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <span className="text-foreground font-semibold">Amount</span>
                <span className="text-cyan-400 font-bold text-lg">${parseFloat(formData.amount).toFixed(2)}</span>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-200">
                This action cannot be undone. Please verify all details are correct.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowConfirmation(false)}
                variant="outline"
                className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirmTransfer}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Confirm Transfer'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
