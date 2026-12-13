import assistedVideo from '../assets/banking-loop-assisted-banking-metallic.mp4'
import assistedPoster from '../assets/banking-loop-assisted-banking-metallic-poster.png'
// Currency footage by Parth Patel, adapted under the Pexels License.
// https://www.pexels.com/video/money-currency-indian-counting-4112783/
import transfersVideo from '../assets/banking-loop-money-transfers-cinematic.mp4'
import transfersPoster from '../assets/banking-loop-money-transfers-cinematic-poster.png'
import billsVideo from '../assets/banking-loop-bill-payments-contactless.mp4'
import billsPoster from '../assets/banking-loop-bill-payments-contactless-poster.png'
import type { ServiceSlide } from '../types/services'

export const services: readonly [ServiceSlide, ...ServiceSlide[]] = [
  {
    id: 'assisted-banking',
    tab: 'Assisted banking',
    title: 'Bank closer to home',
    description: 'Visit a local retailer to withdraw cash or check your balance with Aadhaar-enabled banking or a Micro ATM.',
    action: 'Explore assisted banking',
    videoSrc: assistedVideo,
    posterSrc: assistedPoster,
    details: [
      'Use Aadhaar-enabled banking to access an Aadhaar-linked account at a participating retailer.',
      'Use a debit card at a Micro ATM for cash withdrawals or balance enquiries.',
    ],
  },
  {
    id: 'money-transfer',
    tab: 'Money transfers',
    title: 'Send money across India',
    description: 'Use Domestic Money Transfer at a local retailer to send money to a bank account within India.',
    action: 'Explore money transfers',
    videoSrc: transfersVideo,
    posterSrc: transfersPoster,
    details: [
      'Bring the recipient’s bank details to a participating retailer.',
      'Confirm the recipient and amount before sending the transfer.',
    ],
  },
  {
    id: 'bill-payments',
    tab: 'Bill payments',
    title: 'Take care of everyday bills',
    description: 'Pay electricity, water and gas bills, recharge mobile or DTH services, and handle education fees.',
    action: 'Explore bill payments',
    videoSrc: billsVideo,
    posterSrc: billsPoster,
    details: [
      'Bring your bill or customer reference so the retailer can find the payment.',
      'Check the biller and amount before completing the payment.',
    ],
  },
]

