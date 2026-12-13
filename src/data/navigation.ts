export type NavigationItem = {
  label: string
  children?: NavigationItem[]
}

const items = (...labels: string[]): NavigationItem[] => labels.map((label) => ({ label }))
const menu = (label: string, children: NavigationItem[]): NavigationItem => ({ label, children })

const travel = menu('Travel Services', items('Flight Booking', 'Bus Ticket', 'Hotel Booking', 'Travel Package'))
const loans = menu('Loans', items('Business Loan', 'Personal Loan', 'Gold Loan'))
const insurance = menu('Insurance Services', items('Life Insurance', 'Health Insurance', 'Travel Insurance', 'General Insurance'))

export const navigationItems: NavigationItem[] = [
  menu('Home', items('Home 1', 'Home 2')),
  menu('Prime Customer', [
    ...items('Utility Bill Payments', 'Education Fee Payment'),
    travel,
    loans,
    insurance,
    menu('Wealth Services', items('Equity', 'Derivatives', 'Mutual Funds', 'Exchange Traded Funds (ETFs)', 'Systematic Investment Plans (SIP)', 'Tax Saving', 'Commodities')),
    ...items('FASTag', 'Municipal Tax'),
  ]),
  menu('Businesses', [
    { label: 'Domestic Money Transfer (DMT)' },
    menu('Micro ATM (mATM)', items('Cash Withdrawal', 'Balance Enquiry')),
    menu('Aadhaar Enabled Payment System (AePS)', items('Cash Deposits', 'Balance Enquiry', 'Aadhaar Banking', 'Mini Statement')),
    travel,
    insurance,
    menu('Utility Bill Payments', items('Bharat Bill Payment System (BBPS)', 'Recharge')),
    ...items('Credit Card Bill Payment', 'PAN Card Services'),
  ]),
  { label: 'Travel Package' },
  loans,
  menu('Company', items('About Us', 'Our Team', 'Awards', 'News & Media')),
  menu('Investor Relations', [
    menu('Management', items('Details of Board', 'KMP & SMP', 'Committees')),
    ...items('Promoters Message', 'Shareholding Information', 'Financial Results', 'Corporate Policies', 'Annual Report', 'IPO', 'Investor Grievances', 'Group Company', 'Subsidiary Company', 'Corporate Information', 'Details of RTA'),
    menu('Others', items('Material Creditors', 'Material Contracts', 'Material Documents')),
  ]),
  menu('Corporate Governance', [
    menu('General Meeting', items('Annual General Meeting', 'Extraordinary General Meeting')),
    ...items('Charter Documents', 'Contact Details of KMP Responsible for Determining Materiality'),
  ]),
  { label: 'Contact Us' },
]
