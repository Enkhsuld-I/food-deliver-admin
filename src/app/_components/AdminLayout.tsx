import react from "react"
import { Header } from "./Header"
import { Sidebar } from "./Sidebar"
import { Category } from "./Category"



export const AdminLayout = ({children}: {children: react.ReactNode}) =>{
    return(
        <div className="flex">
            <Sidebar></Sidebar>
            <div className="w-full">
                <Category></Category>
                {children}
            </div>
        </div>
    )
}