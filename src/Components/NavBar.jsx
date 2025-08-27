import React from 'react'
import { BsSearch } from "react-icons/bs";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaRegEnvelope } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
function NavBar() {
  return (
    <div className=' fixed flex justify-between right-0 bg-white shadow p-[30px] w-[75%] '>
        <div> 
            <BsSearch />
            </div>
            <div className='flex gap-2.5 '>
                <IoMdNotificationsOutline />
                <FaRegEnvelope />
                <CgProfile />
            </div>

    </div>
  )
}

export default NavBar