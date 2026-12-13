import billReview from '../assets/voices-bill-review.jpg'
import cardReader from '../assets/voices-card-reader.jpg'
import communityBanking from '../assets/voices-community-banking.jpg'
import farmerMarket from '../assets/voices-farmer-market.jpg'
import localRetailer from '../assets/voices-local-retailer.jpg'
import paymentCounter from '../assets/voices-payment-counter.jpg'
import receiptReview from '../assets/voices-receipt-review.jpg'
import shopOperator from '../assets/voices-shop-operator.jpg'
import neighborhoodBanking from '../assets/problems-local-banking.jpg'
import householdSavings from '../assets/problems-savings-access.jpg'
import schoolFees from '../assets/blog-education-fees.jpg'
import utilityBills from '../assets/blog-utility-bills.jpg'

export const homeTwoPhotoColumns = [
  [farmerMarket, communityBanking, utilityBills],
  [localRetailer, neighborhoodBanking, cardReader],
  [paymentCounter, schoolFees, shopOperator],
  [billReview, receiptReview, householdSavings],
] as const
