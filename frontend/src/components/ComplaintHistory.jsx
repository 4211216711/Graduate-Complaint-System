import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useEffect, useState } from "react";

export default function ComplaintHistroy() {
  const [complaints,setComplaints] = useState([])

  useEffect(()=> {
    const fetchComplaints = async () => {
      const res = await fetch('/api/complaint/get', {
        
      })
      const data = await res.json()
      setComplaints(data)
    }
    fetchComplaints()
  })
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHead>
          <TableHeadCell>Full Name</TableHeadCell>
          <TableHeadCell>Index Number</TableHeadCell>
          <TableHeadCell>Phone Number</TableHeadCell>
          <TableHeadCell>Programme</TableHeadCell>
          <TableHeadCell>Intake</TableHeadCell>
          <TableHeadCell>Request/Issue</TableHeadCell>
          <TableHeadCell>Description</TableHeadCell>
          <TableHeadCell>Date</TableHeadCell>
          <TableHeadCell>Status</TableHeadCell>

          
        </TableHead>
        <TableBody className="divide-y">
          {complaints.map((complaint)=> (
            
          
          <TableRow key={complaint._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              
              {complaint.name}
            </TableCell>
            <TableCell>{complaint.indexNumber}</TableCell>
            <TableCell>{complaint.number}</TableCell>
            <TableCell>{complaint.programme}</TableCell>
            <TableCell>{complaint.intake}</TableCell>
            <TableCell>{complaint.request}</TableCell>
            <TableCell>{complaint.description}</TableCell>
            <TableCell>{new Date(complaint.createdAt).toLocaleDateString()}</TableCell>
            <TableCell>{complaint.status}</TableCell>

            
    
          </TableRow>
        ))}
        </TableBody>
      </Table>
    </div>
  );
}
