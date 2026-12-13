import localBanking from '../assets/problems-local-banking.jpg'
import fragmentedServices from '../assets/problems-fragmented-services.jpg'
import savingsAccess from '../assets/problems-savings-access.jpg'
import merchantIncome from '../assets/problems-merchant-income.jpg'
import type { BankingProblem } from '../types/whyChooseUs'

export const bankingProblems: readonly [BankingProblem, ...BankingProblem[]] = [
  {
    id: 'local-banking',
    title: 'Limited access to digital banking',
    description: 'In smaller towns and villages, everyday banking can mean a long trip to the nearest branch or ATM.',
    imageSrc: localBanking,
    imageAlt: 'A customer receiving a receipt at a neighborhood banking counter',
  },
  {
    id: 'fragmented-services',
    title: 'Financial services spread across locations',
    description: 'Paying bills, sending money, and withdrawing cash can require separate trips.',
    imageSrc: fragmentedServices,
    imageAlt: 'A clerk helping a customer review utility bills and banking paperwork',
  },
  {
    id: 'savings-access',
    title: 'Fewer ways to build savings',
    description: 'Families in underserved areas may have fewer places to learn about savings and investment options.',
    imageSrc: savingsAccess,
    imageAlt: 'A couple reviewing their household ledger with an adviser',
  },
  {
    id: 'merchant-income',
    title: 'Limited income opportunities for local shops',
    description: 'Neighborhood retailers with thin margins often have few ways to earn beyond their regular sales.',
    imageSrc: merchantIncome,
    imageAlt: 'A local shop owner checking a payment terminal beside her ledger',
  },
]
