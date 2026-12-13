import type { FaqCategory, FaqItem } from '../types/faq'

export const faqCategories: readonly FaqCategory[] = ['General', 'Banking', 'Payments', 'Security']

export const faqItems: Record<FaqCategory, readonly FaqItem[]> = {
  General: [
    {
      id: 'available-services',
      question: 'What digital services does Mythri DigiTech cover?',
      answer: 'Mythri DigiTech focuses on everyday services such as assisted banking, domestic money transfers, utility bill payments, recharges, and education fee payments.',
    },
    {
      id: 'assisted-services',
      question: 'How do assisted digital services work?',
      answer: 'A participating local merchant can guide you through a transaction at their counter. Ask which services are available and review the transaction details before confirming.',
    },
    {
      id: 'merchant-services',
      question: 'What services can local merchants offer?',
      answer: 'Depending on their setup, participating merchants can help customers withdraw cash, send money, pay bills, or recharge a mobile connection.',
    },
  ],
  Banking: [
    {
      id: 'aeps',
      question: 'What is Aadhaar Enabled Payment System (AePS)?',
      answer: 'AePS uses Aadhaar and biometric authentication to let customers perform basic transactions, such as cash withdrawals and balance enquiries, on an Aadhaar-linked bank account.',
    },
    {
      id: 'micro-atm',
      question: 'How does a Micro ATM work?',
      answer: 'A Micro ATM is a portable terminal used by participating merchants. Customers can use a supported debit card to withdraw cash or check their balance at the counter.',
    },
    {
      id: 'domestic-transfers',
      question: 'What is a domestic money transfer?',
      answer: 'Domestic Money Transfer (DMT) lets you send money to a bank account in India. Check the recipient’s bank details, the transfer amount, and any fee before confirming.',
    },
  ],
  Payments: [
    {
      id: 'utility-bills',
      question: 'Which utility bills can I pay?',
      answer: 'Participating billers can include electricity, water, gas, and broadband providers. Have your consumer or account number handy so you can check the bill details before paying.',
    },
    {
      id: 'recharges',
      question: 'What types of recharges are available?',
      answer: 'Recharge services can cover prepaid mobile connections and DTH television. Check the operator, account or mobile number, and the selected plan before confirming.',
    },
    {
      id: 'education-fees',
      question: 'Can I pay education fees digitally?',
      answer: 'Where the institution supports digital fee collection, follow its payment instructions, verify the student details and fee amount, and keep the receipt for your records.',
    },
  ],
  Security: [
    {
      id: 'payment-checks',
      question: 'What should I check before confirming a payment?',
      answer: 'Verify the recipient or biller, the reference number, and the total amount. Keep the receipt or transaction reference so you can check the status later.',
    },
    {
      id: 'pending-payment',
      question: 'What if a transaction is pending or fails?',
      answer: 'Keep the transaction reference and check whether your account was debited. If the status stays unclear, contact the service counter or your bank before trying the payment again.',
    },
    {
      id: 'payment-details',
      question: 'Which payment credentials should I keep private?',
      answer: 'Keep your PIN, passwords, and one-time passcodes private. Enter credentials yourself on the authorised terminal or payment screen when prompted.',
    },
  ],
}
