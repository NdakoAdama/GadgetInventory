import React from 'react'
import { MdOutlineInventory, MdOutlineDashboard, MdOutlineInventory2, MdAddShoppingCart,  MdOutlineShoppingCart, MdInsertChartOutlined, MdOutlineSettings, MdOutlineNotificationImportant } from "react-icons/md";
import TopProductsChart from './TopProductsChart';

function Dashboard() {
    const dashboards = [
        {title:"PRODUCTS",
        icon:<MdOutlineInventory2 size={24} className='text-[#246ded]' />,
        number:"249", 
        boarderColor:"border-l-8 border-[#246ded]"},

        {title:"PURCHASE ORDER", 
        icon:<MdAddShoppingCart size={30} className='text-[#f5b84e]'/>,
        number:"83",
        boarderColor:"border-l-8 border-[#f5b84e]"},

        {title:"SALES ORDER", 
        icon:<MdOutlineShoppingCart size={30} className='text-[#367851]'/>,
        number:"79",
        boarderColor:"border-l-8 border-[#367851]"},

        {title:"INVENTORY ALERT", 
        icon:<MdOutlineNotificationImportant size={30} className='text-[#cc3b42]'/>,
        number:"56",
        boarderColor:"border-l-8 border-[#cc3b42]"},
    ]
  return (
    <div className='p-6 space-y-6 '>
        <h3 className='mt-5 ml-[30%] pl-10'>DASHBOARD</h3>

        <div className='grid grid-cols-4 gap-2.5'>
            {dashboards.map ((dashboard, index) =>(
                <div className={`${dashboard.boarderColor}`}>
            <div className=''>
                <h5 className=''>{dashboard.title}</h5>
                {dashboard.icon}
                {/* <MdOutlineInventory2 size={24} className='text-[#246ded]' /> */}
            </div>
            <p className=''>{dashboard.number}</p>
            </div>
            ))}



            





             
        
        

            {/* <div className=' w-fit mt-[50px] py-[50px] px-[50px] bg-white shadow rounded border-l-8 border-l-[#246ded]'>
            <div className='flex gap-3.5'>
                <h5 className='text-xl'>PRODUCTS</h5>
                <MdOutlineInventory2 size={24} className='text-[#246ded]' />
            </div>
            <p className='mt-[20px] font-bold text-2xl text-[#666666]'>249</p>
            </div> */}

            </div>

           

        </div>
  )
}

export default Dashboard




//  <div className='grid grid-cols-4 gap-2.5'>
//             {dashboards.map ((dashboard, index) =>(
//                 <div className={` w-fit justify-center items-center mt-[50px] py-[30px] px-[30px] bg-white shadow rounded ${dashboard.boarderColor}`}>
//             <div className='flex gap-3.5 items-center justify-center'>
//                 <h5 className='text-xl'>{dashboard.title}</h5>
//                 {dashboard.icon}
//                 {/* <MdOutlineInventory2 size={24} className='text-[#246ded]' /> */}
//             </div>
//             <p className='mt-[20px] font-bold text-2xl text-[#666666]'>{dashboard.number}</p>
//             </div>
//             ))}
//             </div>
        
        