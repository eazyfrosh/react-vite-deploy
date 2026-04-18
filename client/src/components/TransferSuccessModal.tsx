import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle, Download, Eye, X } from 'lucide-react';
import { generateTransferReceipt } from '@/lib/statementGenerator';
import { toast } from 'sonner';

interface TransferSuccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recipientName: string;
  recipientBank: string;
  recipientAccount: string;
  amount: number;
  currency: string;
  timestamp: Date;
  referenceNumber: string;
  onDone?: () => void;
}

export function TransferSuccessModal({
  open,
  onOpenChange,
  recipientName,
  recipientBank,
  recipientAccount,
  amount,
  currency,
  timestamp,
  referenceNumber,
  onDone,
}: TransferSuccessModalProps) {
  const [showReceipt, setShowReceipt] = useState(false);

  const currencySymbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£' };
  const currencySymbol = currencySymbols[currency] || '$';

  const handleDownloadReceipt = () => {
    try {
      generateTransferReceipt(
        recipientName,
        recipientAccount,
        recipientBank,
        amount,
        currency,
        timestamp,
        referenceNumber
      );
      toast.success('Receipt downloaded successfully');
    } catch (error) {
      toast.error('Failed to download receipt');
    }
  };

  const handleDone = () => {
    onOpenChange(false);
    if (onDone) {
      onDone();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-white/10 max-w-md overflow-hidden">
        {!showReceipt ? (
          <>
            {/* Success Animation */}
            <div className="flex flex-col items-center justify-center py-8 space-y-6">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl animate-pulse" />
                <div className="relative w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center animate-in fade-in zoom-in duration-500">
                  <CheckCircle className="w-12 h-12 text-emerald-400" />
                </div>
              </div>

              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Transfer Successful!</h2>
                <p className="text-sm text-muted-foreground">Your money has been sent successfully</p>
              </div>
            </div>

            {/* Transaction Summary */}
            <div className="bg-white/5 rounded-xl p-6 space-y-4 border border-white/10">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Recipient</span>
                  <span className="text-sm font-semibold text-foreground text-right max-w-xs">{recipientName}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Bank</span>
                  <span className="text-sm font-semibold text-foreground text-right max-w-xs">{recipientBank}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Account</span>
                  <span className="text-sm font-semibold text-foreground text-right max-w-xs">
                    ••••{recipientAccount.slice(-4)}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="text-lg font-bold text-cyan-400">
                    {currencySymbol}{amount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Date & Time</span>
                  <span className="text-sm font-semibold text-foreground text-right">
                    {timestamp.toLocaleDateString()} {timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Reference</span>
                  <span className="text-sm font-mono text-foreground">{referenceNumber}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => setShowReceipt(true)}
                className="w-full bg-white/10 hover:bg-white/20 border border-white/10 text-foreground"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Receipt
              </Button>
              <Button
                onClick={handleDownloadReceipt}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Receipt
              </Button>
              <Button
                onClick={handleDone}
                variant="outline"
                className="w-full border-white/10 text-foreground hover:bg-white/5"
              >
                Done
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Receipt Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-foreground">Transfer Receipt</h3>
                <button
                  onClick={() => setShowReceipt(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-white/5 rounded-xl p-6 space-y-4 border border-white/10 max-h-96 overflow-y-auto">
                {/* Receipt Header */}
                <div className="text-center space-y-1 pb-4 border-b border-white/10">
                  <h4 className="text-lg font-bold text-cyan-400">NovaBank</h4>
                  <p className="text-xs text-muted-foreground">Transfer Receipt</p>
                </div>

                {/* Receipt Details */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reference:</span>
                    <span className="font-mono text-foreground">{referenceNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground">{timestamp.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground">{timestamp.toLocaleTimeString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="text-emerald-400 font-semibold">Completed</span>
                  </div>
                </div>

                {/* Transfer Details */}
                <div className="bg-white/5 rounded-lg p-4 space-y-3 border border-white/10">
                  <h5 className="font-semibold text-foreground text-sm">Transfer Details</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recipient:</span>
                      <span className="text-foreground font-semibold">{recipientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank:</span>
                      <span className="text-foreground">{recipientBank}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Account:</span>
                      <span className="text-foreground font-mono">••••{recipientAccount.slice(-4)}</span>
                    </div>
                    <div className="border-t border-white/10 pt-2 flex justify-between">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="text-lg font-bold text-cyan-400">
                        {currencySymbol}{amount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="text-xs text-muted-foreground text-center pt-4 border-t border-white/10">
                  <p>This receipt confirms that your transfer has been successfully processed.</p>
                  <p className="mt-2">Please keep this receipt for your records.</p>
                </div>
              </div>

              {/* Receipt Actions */}
              <div className="space-y-2">
                <Button
                  onClick={handleDownloadReceipt}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt
                </Button>
                <Button
                  onClick={() => setShowReceipt(false)}
                  variant="outline"
                  className="w-full border-white/10 text-foreground hover:bg-white/5"
                >
                  Back
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
