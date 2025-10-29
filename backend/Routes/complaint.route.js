import express  from "express";
import { createComplaint, getAllComplaints, getUserComplaints, updateComplaintStatus } from "../Controllers/complaintController.js";
import { verifyToken } from "../utils/verifyUser.js";

const router = express.Router()

router.post('/create', verifyToken, createComplaint)
router.get('/get', verifyToken, getUserComplaints )
router.get('/getall', getAllComplaints)
router.put('/:id', verifyToken, updateComplaintStatus)

export default router