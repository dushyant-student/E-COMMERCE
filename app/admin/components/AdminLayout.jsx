
"use client"

import { useState, useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import Header from "./Header"
import Sidebar from "./Sidebar"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@heroui/react"
import { CircularProgress } from "@mui/material"



export default function AdminLayout({ children }) {

    const { user, isLoading } = useAuth()    
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()
    const router = useRouter()

    const sidebarRef = useRef(null)

    
    useEffect(() => {
        setIsOpen(false)
    }, [pathname])

    
    // Close sidebar on outside click
    useEffect(() => {

        function handleClickOutside(event) {
            if (
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            )
        }

    }, [])



    // Authentication loading
    if (isLoading) {
        return (
            <div className="h-screen w-full flex justify-center items-center">
                <CircularProgress />
            </div>
        )
    }

    // User not logged in
    if (!user) {
        return (
            <div className="h-screen flex flex-col justify-center items-center gap-4">
                <h1>Please login first.</h1>
                <Button onPress={() => router.replace("/login")}>
                    Login
                </Button>
            </div>
        )
    }


    // Admin dashboard
    return (
        <main className="relative flex">

            {/* Desktop Sidebar */}
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Mobile Sidebar */}
            <div
                ref={sidebarRef}
                className={`
                    fixed md:hidden
                    top-0 left-0
                    h-screen
                    z-50
                    ease-in-out duration-300
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                <Sidebar />
            </div>

            {/* Main Content */}
            <section className="flex-1 flex flex-col min-h-screen">

                <Header
                    toggleSidebar={() => setIsOpen(prev => !prev)}
                />

                <section className="flex-1">
                    {children}
                </section>

            </section>

        </main>
    )
}
