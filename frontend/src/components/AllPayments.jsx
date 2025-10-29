
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export function AllPayments() {
  const [payments,setPayments] = useState([])
  const {currentUser} = useSelector((state) => state.user)

  useEffect(()=> {
    const fetchPayments = async () => {
      const res = await fetch('/api/payment/allpayments', {
        
      })
      const data = await res.json()
      setPayments(data)
    }
    fetchPayments()
  })
  return (
    <div className="overflow-x-auto">
      <Table striped>
        <TableHead>
          <TableHeadCell>Full Name</TableHeadCell>
          <TableHeadCell>Phone Number</TableHeadCell>
          <TableHeadCell>Purpose</TableHeadCell>
          <TableHeadCell>Amount</TableHeadCell>
          <TableHeadCell>Date</TableHeadCell>
        
        </TableHead>
        <TableBody className="divide-y">
          {payments.map((p)=> (

          
          <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {p.fullName}
            </TableCell>
            <TableCell>{p.phoneNumber}</TableCell>
            <TableCell>{p.purpose}</TableCell>
            <TableCell>{p.amount}</TableCell>
            <TableCell>{new Date(p.createdAt).toLocaleDateString()}</TableCell>

            
          </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
