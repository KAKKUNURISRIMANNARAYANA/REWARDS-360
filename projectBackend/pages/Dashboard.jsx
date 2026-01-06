import React from 'react'
import PointsSummary from '../components/PointsSummary.jsx'
import StatCards from '../components/StatCards.jsx'
import DailyActivities from '../components/DailyActivities.jsx'
import TransactionList from '../components/TransactionList.jsx'
import RewardCard from '../components/RewardCard.jsx'
import { useCustomer } from '../context/CustomerContext.jsx'
export default function Dashboard() {
    const { promotions } = useCustomer()
    return (
        <div className="container-responsive space-y-6">
            <PointsSummary />
            <StatCards />
            <DailyActivities />
            <TransactionList limit={10} />
            
<section>
  <h3 className="text-lg font-semibold mb-3">Member Offers</h3>
  <div className="overflow-x-auto scrollbar snap-x">
    <div className="flex gap-4 min-w-max pb-2">
      {promotions.slice(0, 7).map(p => (
        <div key={p.id} className="w-72 flex-shrink-0 snap-start">
          <RewardCard promo={p} />
        </div>
      ))}
    </div>
  </div>
</section>


        </div>
    )
}
