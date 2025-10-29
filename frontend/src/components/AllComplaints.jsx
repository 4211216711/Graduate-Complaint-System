import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useEffect, useState } from "react";
import { HiPencil } from "react-icons/hi";
import EditStatusModal from "./EditStatusModal";

export default function AllComplaints() {
    const [complaints, setComplaints] = useState([]);
    const [selectedComplaint, setSelectedComplaint] = useState(null); 
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchComplaints = async () => {
            const res = await fetch('/api/complaint/getall');
            const data = await res.json();
            setComplaints(data);
        };
        fetchComplaints();
    }, []);

    const handleEditClick = (complaint) => {
        setSelectedComplaint(complaint);
        setShowModal(true);
    };

    const handleStatusUpdate = (updatedComplaint) => {
        setComplaints((prevComplaints) =>
            prevComplaints.map((complaint) =>
                complaint._id === updatedComplaint._id ? updatedComplaint : complaint
            )
        );
    };

    return (
        <>
            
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
                        <TableHeadCell>Action</TableHeadCell>
                    </TableHead>
                    <TableBody className="divide-y">
                        {complaints.map((complaint) => (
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
                                <TableCell>
                                    <button
                                        className="text-blue-500 hover:underline"
                                        onClick={() => handleEditClick(complaint)}
                                    >
                                        <HiPencil className="inline" /> Edit
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {showModal && (
                <EditStatusModal
                    complaint={selectedComplaint}
                    onClose={() => setShowModal(false)}
                    onStatusUpdate={handleStatusUpdate}
                />
            )}
        </>
    );
}
