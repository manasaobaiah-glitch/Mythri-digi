import microAtmPhoto from '../assets/blog-micro-atm.jpg'
import transferPhoto from '../assets/blog-domestic-transfers.jpg'
import billPaymentPhoto from '../assets/blog-utility-bills.jpg'
import educationPhoto from '../assets/blog-education-fees.jpg'

export const blogGuides = [
  {
    topic: 'Assisted banking',
    title: 'Micro ATMs',
    description: 'A micro ATM lets a local retailer help you withdraw cash or check your balance using a portable terminal. Before you start, ask which banks the shop supports and whether a fee applies. Check the amount on the screen before confirming, shield your PIN if you enter one, and keep the receipt until you can match the transaction to your bank statement.',
    shortDescription: 'A micro ATM brings cash withdrawals and balance checks to local shops. Ask about fees, check the amount before confirming, and keep the receipt.',
    href: 'https://finkeda.com/blog/what-is-a-micro-atm-and-how-it-works/',
    image: microAtmPhoto,
    alt: 'A neighborhood shop owner holding a portable banking terminal',
  },
  {
    topic: 'Money transfers',
    title: 'Domestic money transfers',
    description: 'Domestic money transfers let you send money to a bank account elsewhere in India. If you use a local service counter, bring the recipient’s details and confirm the account number and IFSC against information they gave you directly. Review the amount and any fee before paying. Keep the transaction reference so you can follow up if the recipient does not see the deposit.',
    shortDescription: 'Check the recipient’s account number and IFSC before sending money. Review the fee and save the transaction reference so you can follow up if needed.',
    href: 'https://finkeda.com/blog/how-domestic-money-transfer-works/',
    image: transferPhoto,
    alt: 'A merchant and customer reviewing a receipt at a local service counter',
  },
  {
    topic: 'Utility bills',
    title: 'Utility bill payments',
    description: 'Bharat Bill Payment System brings participating electricity, water, and gas providers into one payment network. Start with the customer number from your latest bill, then compare the biller name, amount, and due date with the details shown before you pay. Save the receipt or reference number. If the payment appears pending, check its status before trying again to avoid paying twice.',
    shortDescription: 'Use the customer number on your bill to find the payment. Check the provider, amount, and due date, then save the receipt for your records.',
    href: 'https://finkeda.com/blog/bbps-for-utility-bill-payment/',
    image: billPaymentPhoto,
    alt: 'A small-business owner reviewing household paperwork alongside a phone',
  },
  {
    topic: 'Education payments',
    title: 'School fee payments',
    description: 'Paying school fees digitally can make it easier to track what you paid and when. Start with the payment instructions issued by the school. Match the student name, admission number, term, and fee amount before confirming. Save a copy of the receipt with your school records, and check that the school has marked the correct instalment as paid before making another payment.',
    shortDescription: 'Follow the school’s payment instructions and check the student details and term before paying. Save the receipt and confirm the school has recorded the payment.',
    href: 'https://finkeda.com/blog/how-does-finkeda-make-education-fee-payments-easier/',
    image: educationPhoto,
    alt: 'A parent sorting school payment paperwork beside school notebooks',
  },
] as const
