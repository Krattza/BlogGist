import React from 'react'

import Sidebar from '../../components/admin/Sidebar.jsx'
import Hero from '../../components/admin/Hero.jsx'

const AdminPage = () => {
  return (
    <>
        <div className='bg-[#f8f5f0] min-h-screen grid grid-cols-[1fr_4fr]'>
            <Sidebar />
            <Hero/>
        </div>
    </>
  )
}

export default AdminPage