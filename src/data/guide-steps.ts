import { Banknote, ClipboardCheck, ReceiptText } from 'lucide-react'

export const guideSteps = [
  {
    id: 'choose',
    title: 'Choose a digital service',
    description: 'Visit a participating retailer for Aadhaar-enabled banking, a domestic money transfer, or a bill payment.',
    icon: Banknote,
    previewTitle: 'Available services',
    previewItems: ['Aadhaar-enabled banking', 'Domestic money transfer', 'Bill payments and recharges'],
  },
  {
    id: 'review',
    title: 'Review the details',
    description: 'Provide the details required for your service. Check the recipient or biller and confirm the amount before proceeding.',
    icon: ClipboardCheck,
    previewTitle: 'Review your transaction',
    previewItems: ['Recipient or biller', 'Transaction amount', 'Confirm before proceeding'],
  },
  {
    id: 'receipt',
    title: 'Keep your receipt',
    description: 'Check the transaction status and keep the receipt or reference number so you can follow up if needed.',
    icon: ReceiptText,
    previewTitle: 'Transaction record',
    previewItems: ['Transaction status', 'Reference number', 'Payment receipt'],
  },
] as const
