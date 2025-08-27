import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './Components/NavBar'
import SideBar from './Components/SideBar'
import Dashboard from './Components/Dashboard'
import{Routes, Route} from 'react-router-dom'
import DashboardPage from './Pages/DashboardPage'
import ProductsPage from './Pages/ProductsPage'
import InventoryPage from './Pages/InventoryPage'
import PurchaseOrdersPage from './Pages/PurchaseOrdersPage'
import SalesOrdersPage from './Pages/SalesOrdersPage'
import ReportsPage from './Pages/ReportsPage'
import SettingsPage from './Pages/SettingsPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='bg-[#e6e8ed]'>
      <NavBar />
      <div className='flex flex-1'>
      <SideBar/>
      <div className='mt-[100px] flex-1'>
        <Routes>
        <Route element ={<DashboardPage />} path="/dashboard"/>
        <Route element ={<ProductsPage />} path="/products"/>
        <Route element ={<InventoryPage />} path="/inventory"/>
        <Route element ={<PurchaseOrdersPage />} path="/purchaseorders"/>
        <Route element ={<SalesOrdersPage />} path="/salesorders"/>
        <Route element ={<ReportsPage />} path="/reports"/>
        <Route element ={<SettingsPage />} path="/settings"/>
      </Routes>
        
      </div>
      
      </div>

      
    </div>
    
    
      
      
      
      
      
      
      
      
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}


      
    </>
  )
}

export default App
