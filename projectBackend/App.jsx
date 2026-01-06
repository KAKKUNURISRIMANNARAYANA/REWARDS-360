import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Offers from './pages/Offers.jsx'
import Redeem from './pages/Redeem.jsx'
import Redemptions from './pages/Redemptions.jsx'
import Transactions from './pages/Transactions.jsx'
import { CustomerProvider } from './context/CustomerContext.jsx'
export default function App() {
    return (
        <CustomerProvider>
            <Header />
            <main className="py-6">
                <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/offers" element={<Offers />} />
                    <Route path="/redeem/:promoId" element={<Redeem />} />
                    <Route path="/redemptions" element={<Redemptions />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/promotions" element={<PromotionsHome />} />
                    <Route path="/promotions/campaign-builder" element={<CampaignBuilder />} />
                    <Route path="/promotions/audience" element={<AudienceSegmentation />} />
                    <Route path="/promotions/review" element={<CampaignReview />} />
                    <Route path="/promotions/performance" element={<PerformanceDashboard />} />
                    <Route path="/promotions/analytics" element={<CampaignAnalytics />} />
                    <Route path="/promotions/detail/:id" element={<CampaignDetail />} />
                    <Route path="/promotions/tiers" element={<TierManagement />} />
                    <Route path="/promotions/discount-matrix" element={<DiscountMatrix />} />
                    <Route path="/promotions/offer-preview" element={<OfferPreview />} />
                </Routes>
            </main>
            <Footer />
        </CustomerProvider>
    )
}


// Imports for 4.3 module
import PromotionsHome from "./pages/promotions/Promotions.jsx"
import CampaignBuilder from "./pages/promotions/campaigns/CampaignBuilder.jsx"
import AudienceSegmentation from "./pages/promotions/campaigns/AudienceSegmentation.jsx"
import CampaignReview from "./pages/promotions/campaigns/CampaignReview.jsx"
import TierManagement from "./pages/promotions/tiers/TierManagement.jsx"
import DiscountMatrix from "./pages/promotions/tiers/DiscountMatrix.jsx"
import OfferPreview from "./pages/promotions/tiers/OfferPreview.jsx"
import PerformanceDashboard from "./pages/promotions/analytics/PerformanceDashboard.jsx"
import CampaignAnalytics from "./pages/promotions/analytics/CampaignAnalytics.jsx"
import CampaignDetail from "./pages/promotions/analytics/CampaignDetail.jsx"
