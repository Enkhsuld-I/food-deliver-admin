import react from "react"
import { Header } from "./Header"
import { Sidebar } from "./Sidebar"



export const AdminLayout = ({children}: {children: react.ReactNode}) =>{
    return(
        <div className="flex">
            <Sidebar></Sidebar>
            <div className="w-full">
                <Header></Header>
                {children}
            </div>
        </div>
    )
}