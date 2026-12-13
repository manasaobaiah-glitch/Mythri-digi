import billReview from '../assets/voices-bill-review.jpg'
import cardReader from '../assets/voices-card-reader.jpg'
import communityBanking from '../assets/voices-community-banking.jpg'
import farmerMarket from '../assets/voices-farmer-market.jpg'
import localRetailer from '../assets/voices-local-retailer.jpg'
import paymentCounter from '../assets/voices-payment-counter.jpg'
import receiptReview from '../assets/voices-receipt-review.jpg'
import shopOperator from '../assets/voices-shop-operator.jpg'
import householdSavings from '../assets/problems-savings-access.jpg'

// Illustrative previews. Coordinates locate each state in the SVG viewBox.
export const sampleLocations = [
  { state: 'Telangana', x: 38.23, y: 65.06, photo: farmerMarket, description: 'A market vendor checks a digital payment while serving customers.' },
  { state: 'Maharashtra', x: 29.13, y: 60.05, photo: shopOperator, description: 'A neighborhood retailer uses a payment terminal at the counter.' },
  { state: 'Gujarat', x: 14.84, y: 50.12, photo: localRetailer, description: 'A local shop can help customers access everyday digital services.' },
  { state: 'Rajasthan', x: 22.01, y: 37.85, photo: communityBanking, description: 'A customer receives a transaction receipt at an assisted banking counter.' },
  { state: 'Punjab', x: 26.93, y: 24.03, photo: cardReader, description: 'A portable terminal brings basic banking tasks closer to home.' },
  { state: 'Uttar Pradesh', x: 43.09, y: 36.78, photo: billReview, description: 'A customer checks the bill details before making a payment.' },
  { state: 'Assam', x: 81.68, y: 38.64, photo: receiptReview, description: 'A customer reviews a receipt after a counter transaction.' },
  { state: 'Karnataka', x: 29.29, y: 74.23, photo: paymentCounter, description: 'A local service counter offers help with everyday digital payments.' },
  { state: 'Tamil Nadu', x: 36.35, y: 85.1, photo: householdSavings, description: 'A household reviews its spending records with an adviser.' },
] as const
