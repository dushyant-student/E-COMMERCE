import React, { Children } from 'react'
import { Menu } from 'lucide-react'
import { Avatar } from '@heroui/react'
import { useAuth } from '@/context/AuthContext'
import { useAdmin } from '@/app/lib/firestore/admins/read'

function Header({toggleSidebar}) {
    const {user} =useAuth()
    // const {data:admin } = useAdmin({email: user?.email})


  return (
    <section className=' sticky top-0 z-1000 flex items-center gap-3 bg-white border-b px-4 py-4' >
        <div className='flex justify-center items-center md:hidden'>
            <button onClick={toggleSidebar}>
                <Menu/>
            </button>
        </div>

           <div className="flex h-8 w-8 mb-4 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-orange-100 text-md font-bold text-orange-600 shadow-md">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (user?.displayName?.trim()?.charAt(0) || "U").toUpperCase()
                )}
              </div>


            <h1 className='text-2xl font-bold mb-4'>Admin Dashboard</h1>
        
    </section >
)
}

export default Header