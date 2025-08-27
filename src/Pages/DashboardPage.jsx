import React from 'react'
import Dashboard from '../Components/Dashboard'
import TopProductsChart from '../Components/TopProductsChart'
import PurchaseandSalesOrderChart from '../Components/PurchaseandSalesOrderChart'

function DashboardPage() {
  return (
    <div>
        <Dashboard/>
        <div className='flex gap-3.5'>
         <TopProductsChart/>
         <PurchaseandSalesOrderChart/>
         </div>
        
         

    </div>


    
  )
}

export default DashboardPage