"use client";

import { auth } from "@/app/lib/firebase";
import toast from "react-hot-toast";
import { signOut } from "firebase/auth";
import { Box, Boxes, CircleUserRound, Folder, LayoutDashboard, LogOut, PackageCheck, ShieldCheck, ShoppingCart, Stars, Tag, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";


 
export default function Sidebar() {
    const menulist = [
        { name: "My Account", link: "/admin/account" ,icon : <CircleUserRound />},
        { name: "Dashboard", link: "/admin" ,icon : <LayoutDashboard />},
        { name: "My Orders", link: "/admin/my-orders", icon: <PackageCheck/> },
        { name: "products", link: "/admin/products" ,icon : <Box />},
        { name: "categories", link: "/admin/categories" ,icon : <Folder />},
        { name: "brands", link: "/admin/brands" ,icon : <Tag />},
        { name: "orders", link: "/admin/orders" ,icon : <ShoppingCart />},
        { name: "customers", link: "/admin/customers" ,icon : <Users />},
        { name: "reviews", link: "/admin/reviews" ,icon : <Stars />},
        { name: "collections", link: "/admin/collections" ,icon : <Boxes/>},
        
    ]  
        
    



    return (
        <section className="sticky top-0 flex flex-col gap-10 bg-white border-r px-5 py-3 h-screen">
            <img src="/svgs/web_logo.png" alt="logo" className="w-40 h-20 object-cover" />
            <ul className="flex-1 h-full overflow-y-auto flex flex-col gap-4">
                {menulist.map((item, index) => (        
                    <Tab item={item} key={index} />
                    
                ))}
            </ul>
            <div className="flex justify-center">
            <button className="flex gap-2 items-center hover:bg-gray-200 rounded-xl p-2 "
            onClick={async () => {
                try {
                        const res = confirm("Do You Want to LogOut? or Exist?");
                        if (!res) return ;
                        await toast.promise(signOut(auth), {
                            error :(e)=> e?.message,
                            loading : "Logging out",
                            success : "Logged out successfully"
                        })
                    }catch (error) {
                        toast.error(error?.message || "An error occurred while logging out");
                        console.log(error)
                    }   

                }} 

            >
                <LogOut className="w-5 h-5"/> logOut 
            </button>

            </div>
        </section>
    )
}   

function Tab({item}) {
    const pathName = usePathname() ;
    const isSelected = pathName === item.link;

return (
  <Link href={item?.link}>
    <li
      className={`flex items-center w-50 gap-2 px-6 py-2 rounded-xl font-semibold
      ${isSelected ? "bg-blue-600" : "hover:bg-gray-200"}
      transition-colors duration-300`}
    >
        
      {item.icon}
      {item.name }
    </li>
  </Link>
);
}