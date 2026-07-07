import { Navigate, Outlet } from "react-router"
import AppLayout from "../components/layouts/App"


const Protected = () => {

    const token = localStorage.getItem('token')

    if(!token) return <Navigate to="login"  replace />


    return <AppLayout />
}

export default Protected