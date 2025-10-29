import {Navbar} from 'flowbite-react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
    const path = useLocation().pathname
  return (
    <Navbar className="border-b-2 bg-[#002451] py-3.5 text-white">
    <Link
      to="/"
      className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold"
    >
      Complaint System
    </Link>

    <div className="flex gap-2 md:order-2">
      <Navbar.Toggle />
    </div>
    
  </Navbar>
  )
}
