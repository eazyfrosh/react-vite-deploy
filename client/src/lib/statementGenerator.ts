import jsPDF from 'jspdf';
import { Transaction } from './mockData';

interface StatementOptions {
  userName: string;
  accountNumber: string;
  routingNumber: string;
  openingBalance: number;
  closingBalance: number;
  transactions: Transaction[];
  startDate: Date;
  endDate: Date;
  currency: string;
}

export function generateBankStatement(options: StatementOptions): void {
  const {
    userName,
    accountNumber,
    routingNumber,
    openingBalance,
    closingBalance,
    transactions,
    startDate,
    endDate,
    currency,
  } = options;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;

  const currencySymbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£' };
  const currencySymbol = currencySymbols[currency] || '$';

  /* Header */
  doc.setFontSize(24);
  doc.setTextColor(6, 182, 212); /* Cyan */
  doc.text('NovaBank', 20, yPosition);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Smart Banking for the Future', 20, yPosition + 8);

  /* Statement Title */
  yPosition += 20;
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('Bank Statement', 20, yPosition);

  /* Account Details */
  yPosition += 15;
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);

  const accountDetails = [
    `Account Holder: ${userName}`,
    `Account Number: ${accountNumber}`,
    `Routing Number: ${routingNumber}`,
    `Statement Period: ${startDate.toLocaleDateString()} to ${endDate.toLocaleDateString()}`,
    `Generated: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`,
  ];

  accountDetails.forEach((detail) => {
    doc.text(detail, 20, yPosition);
    yPosition += 7;
  });

  /* Summary Section */
  yPosition += 10;
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Account Summary', 20, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);

  const summaryData = [
    [`Opening Balance:`, `${currencySymbol}${openingBalance.toFixed(2)}`],
    [`Total Credits:`, `${currencySymbol}${transactions.filter((t) => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}`],
    [`Total Debits:`, `${currencySymbol}${transactions.filter((t) => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0).toFixed(2)}`],
    [`Closing Balance:`, `${currencySymbol}${closingBalance.toFixed(2)}`],
  ];

  summaryData.forEach(([label, value]) => {
    doc.text(label, 20, yPosition);
    doc.text(value, pageWidth - 40, yPosition, { align: 'right' });
    yPosition += 7;
  });

  /* Transactions Table */
  yPosition += 10;
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Transaction Details', 20, yPosition);

  yPosition += 10;

  /* Table Header */
  doc.setFillColor(6, 182, 212);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);

  const colWidths = {
    date: 30,
    description: 60,
    type: 20,
    amount: 30,
  };

  const headerY = yPosition;
  doc.rect(20, headerY - 5, pageWidth - 40, 8, 'F');
  doc.text('Date', 25, headerY);
  doc.text('Description', 60, headerY);
  doc.text('Type', 125, headerY);
  doc.text('Amount', pageWidth - 35, headerY, { align: 'right' });

  yPosition += 10;
  doc.setTextColor(0, 0, 0);

  /* Table Rows */
  transactions.slice(0, 20).forEach((txn) => {
    if (yPosition > pageHeight - 20) {
      doc.addPage();
      yPosition = 20;

      /* Repeat header on new page */
      doc.setFillColor(6, 182, 212);
      doc.setTextColor(255, 255, 255);
      doc.rect(20, yPosition - 5, pageWidth - 40, 8, 'F');
      doc.text('Date', 25, yPosition);
      doc.text('Description', 60, yPosition);
      doc.text('Type', 125, yPosition);
      doc.text('Amount', pageWidth - 35, yPosition, { align: 'right' });
      yPosition += 10;
      doc.setTextColor(0, 0, 0);
    }

    const date = new Date(txn.timestamp).toLocaleDateString();
    const description = txn.description.substring(0, 30);
    const type = txn.type === 'credit' ? 'CR' : 'DR';
    const amount = `${currencySymbol}${txn.amount.toFixed(2)}`;

    doc.text(date, 25, yPosition);
    doc.text(description, 60, yPosition);
    doc.text(type, 125, yPosition);
    doc.text(amount, pageWidth - 35, yPosition, { align: 'right' });

    yPosition += 7;
  });

  /* Footer */
  yPosition += 15;
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('This is a computer-generated statement. No signature is required.', 20, yPosition);
  doc.text('For security purposes, please keep this statement in a safe place.', 20, yPosition + 5);

  /* Page number */
  doc.setFontSize(8);
  doc.text(
    `Page 1 of 1`,
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );

  /* Download */
  const fileName = `NovaBank_Statement_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
}

export function generateTransferReceipt(
  recipientName: string,
  recipientAccount: string,
  recipientBank: string,
  amount: number,
  currency: string,
  timestamp: Date,
  referenceNumber: string
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPosition = 20;

  const currencySymbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£' };
  const currencySymbol = currencySymbols[currency] || '$';

  /* Header */
  doc.setFontSize(20);
  doc.setTextColor(6, 182, 212);
  doc.text('NovaBank', 20, yPosition);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Transfer Receipt', 20, yPosition + 8);

  /* Receipt Details */
  yPosition += 25;
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);

  const receiptDetails = [
    `Reference Number: ${referenceNumber}`,
    `Date & Time: ${timestamp.toLocaleDateString()} ${timestamp.toLocaleTimeString()}`,
    `Status: Completed`,
  ];

  receiptDetails.forEach((detail) => {
    doc.text(detail, 20, yPosition);
    yPosition += 7;
  });

  /* Transfer Details */
  yPosition += 10;
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('Transfer Details', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);

  const transferDetails = [
    [`Recipient Name:`, recipientName],
    [`Bank Name:`, recipientBank],
    [`Account Number:`, recipientAccount],
    [`Amount:`, `${currencySymbol}${amount.toFixed(2)}`],
  ];

  transferDetails.forEach(([label, value]) => {
    doc.text(label, 20, yPosition);
    doc.text(value, 80, yPosition);
    yPosition += 7;
  });

  /* Footer */
  yPosition += 15;
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('This receipt confirms that your transfer has been successfully processed.', 20, yPosition);
  doc.text('Please keep this receipt for your records.', 20, yPosition + 5);

  /* Download */
  const fileName = `NovaBank_Receipt_${referenceNumber}.pdf`;
  doc.save(fileName);
}
