import cardReader from '../assets/voices-card-reader.jpg'
import receiptReview from '../assets/voices-receipt-review.jpg'
import billReview from '../assets/voices-bill-review.jpg'
import shopOperator from '../assets/voices-shop-operator.jpg'
import type { BankingProblem } from '../types/whyChooseUs'

export const bankingSolutions: readonly [BankingProblem, ...BankingProblem[]] = [
  {
    id: 'assisted-banking',
    title: 'Bring assisted banking closer to home',
    description: 'Neighborhood merchants can help customers withdraw cash and check balances through AePS or a micro ATM.',
    imageSrc: cardReader,
    imageAlt: 'A customer using a card reader at a local shop',
  },
  {
    id: 'money-transfers',
    title: 'Help customers send money across India',
    description: 'Customers can make domestic money transfers with help from a local service counter.',
    imageSrc: receiptReview,
    imageAlt: 'A customer reviewing a transaction receipt at a shop counter',
  },
  {
    id: 'bill-payments',
    title: 'Bring bills, recharges, and fees together',
    description: 'Customers can pay utility bills, recharge mobile phones, and make education fee payments.',
    imageSrc: billReview,
    imageAlt: 'A customer and merchant reviewing a bill together',
  },
  {
    id: 'merchant-tools',
    title: 'Help local shops offer more services',
    description: 'Merchants can use digital tools to add financial services to their existing business.',
    imageSrc: shopOperator,
    imageAlt: 'A shop operator working at a neighborhood service counter',
  },
]
