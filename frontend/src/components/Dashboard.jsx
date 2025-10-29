import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import Sidebar from "./Sidebar"
import Profile from "./Profile"
import CreateComplaint from "./CreateComplaint"
import ComplaintHistroy from "./ComplaintHistory"
import { Payments } from "./Payments"
import { PaymentHistory } from "./PaymentHistory"
import AllComplaints from "./AllComplaints"
import { AllPayments } from "./AllPayments"
import CreateUsers from "../pages/CreateUsers"

export default function Dashboard() {
    const location = useLocation()
    const [tab, setTab] = useState("")

    useEffect(()=>{
        const urlParams = new URLSearchParams(location.search)
        const tabFromUrl = urlParams.get("tab")
        if (tabFromUrl){
            setTab(tabFromUrl)
        }
    }, [location.search])

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
        <div className="md:w-56">
            <Sidebar/>
        </div>
        <div className="flex-1 p-4">
            {tab === "profile" && <Profile/>}
            {tab === "complaint" && <CreateComplaint/>}
            {tab === "complainthistory" && <ComplaintHistroy/>}
           
            {tab === "allcomplaints" && <AllComplaints/> }
            
            {tab === 'create-users' && <CreateUsers/>}
        </div>
    </div>
  )
}
