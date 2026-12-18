import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

export default function Footer() {
  return (
    <footer className='flex flex-col gap-3 w-full bg-blue-100 border-t p-5 md:p-10'>
        <div className='flex flex-cols md:flex-row md:justify-between gap-3'>
            <img className='h-8 w-20'  src="/svgs/web_logo.png" alt="Logo"/>
            <div className='flex flex-cols md:flex-row gap-14'>
                <div className='flex gap-2 item-center '>
                    <Phone size={20} className='text-blue-500'/>
                    <h2>+91 910XXXXXX</h2>
                </div>
                <div className='flex gap-2 item-center '>
                    <Mail size={20} className='text-blue-500'/>
                    <h2>Rajender Parsaad </h2>
                </div>
                <div className='flex gap-2 item-center '>
                    <MapPin size={20} className='text-blue-500'/>
                    <h2>New Delhi</h2>
                </div>

            </div>
        </div>
        <hr/>
        <div className='flex justify-center w-full py-5'>
            <h3 className='text-sm font-bold text-gray-700'>
                 2026 ALL @rights reserver by Dushyant
            </h3>
        </div>
    </footer>
  )
}
